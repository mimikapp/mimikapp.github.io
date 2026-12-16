import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import {
  getAnalytics,
  isSupported,
  logEvent,
  type Analytics,
} from "firebase/analytics";

export type FirebasePublicConfig = {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  measurementId: string;
};

export type AnalyticsInitBlockReason =
  | "ssr"
  | "dev_disabled"
  | "missing_config"
  | "unsupported"
  | null;

let lastBlockReason: AnalyticsInitBlockReason = null;

function readConfig(): FirebasePublicConfig | null {
  const {
    PUBLIC_FIREBASE_API_KEY: apiKey,
    PUBLIC_FIREBASE_AUTH_DOMAIN: authDomain,
    PUBLIC_FIREBASE_PROJECT_ID: projectId,
    PUBLIC_FIREBASE_STORAGE_BUCKET: storageBucket,
    PUBLIC_FIREBASE_MESSAGING_SENDER_ID: messagingSenderId,
    PUBLIC_FIREBASE_APP_ID: appId,
    PUBLIC_FIREBASE_MEASUREMENT_ID: measurementId,
  } = import.meta.env;

  if (
    !apiKey?.trim() ||
    !authDomain?.trim() ||
    !projectId?.trim() ||
    !storageBucket?.trim() ||
    !messagingSenderId?.trim() ||
    !appId?.trim() ||
    !measurementId?.trim()
  ) {
    return null;
  }

  return {
    apiKey,
    authDomain,
    projectId,
    storageBucket,
    messagingSenderId,
    appId,
    measurementId,
  };
}

let analyticsPromise: Promise<Analytics | null> | null = null;
let warnedMissingConfig = false;

function warnOnce(message: string, hint?: string) {
  if (warnedMissingConfig || typeof console === "undefined") {
    return;
  }
  warnedMissingConfig = true;
  console.warn(`[replcat analytics] ${message}`);
  if (hint) {
    console.warn(`[replcat analytics] ${hint}`);
  }
}

function getOrInitApp(config: FirebasePublicConfig): FirebaseApp {
  if (getApps().length > 0) {
    return getApps()[0]!;
  }
  return initializeApp(config);
}

/** Why analytics did not start (for debugging in the browser console). */
export function getAnalyticsBlockReason(): AnalyticsInitBlockReason {
  if (typeof window === "undefined") {
    return "ssr";
  }
  if (import.meta.env.DEV && import.meta.env.PUBLIC_FIREBASE_ANALYTICS_IN_DEV !== "true") {
    return "dev_disabled";
  }
  if (!readConfig()) {
    return "missing_config";
  }
  return lastBlockReason;
}

/** Initializes GA4 via Firebase Analytics. No-op without config, in SSR, or when unsupported. */
export function initAnalytics(): Promise<Analytics | null> {
  if (typeof window === "undefined") {
    lastBlockReason = "ssr";
    return Promise.resolve(null);
  }

  if (import.meta.env.DEV && import.meta.env.PUBLIC_FIREBASE_ANALYTICS_IN_DEV !== "true") {
    lastBlockReason = "dev_disabled";
    warnOnce(
      "Disabled in `astro dev`. Set PUBLIC_FIREBASE_ANALYTICS_IN_DEV=true in .env to test events locally.",
    );
    return Promise.resolve(null);
  }

  const config = readConfig();
  if (!config) {
    lastBlockReason = "missing_config";
    warnOnce(
      "Firebase config was not embedded in this build (empty PUBLIC_FIREBASE_* at build time).",
      "Add .env locally and rebuild, or set GitHub Actions secrets on replcatapp.github.io and redeploy. Look for requests to google-analytics.com/g/collect.",
    );
    return Promise.resolve(null);
  }

  analyticsPromise ??= (async () => {
    if (!(await isSupported())) {
      lastBlockReason = "unsupported";
      warnOnce("Analytics is not supported in this browser (isSupported() returned false).");
      return null;
    }
    lastBlockReason = null;
    const app = getOrInitApp(config);
    return getAnalytics(app);
  })();

  return analyticsPromise;
}

export function paramsFromAnalyticsElement(
  el: HTMLElement,
): Record<string, string> {
  const params: Record<string, string> = {};
  for (const attr of el.attributes) {
    if (
      attr.name.startsWith("data-analytics-") &&
      attr.name !== "data-analytics-event" &&
      attr.value
    ) {
      const key = attr.name.slice("data-analytics-".length).replace(/-/g, "_");
      params[key] = attr.value;
    }
  }
  if (el instanceof HTMLAnchorElement) {
    if (!params.link_url) {
      params.link_url = el.href;
    }
    if (el.hash && !params.section) {
      params.section = el.hash.replace(/^#/, "");
    }
  }
  return params;
}

export async function trackEvent(
  name: string,
  params?: Record<string, string | number | boolean>,
): Promise<void> {
  const analytics = await initAnalytics();
  if (!analytics) {
    return;
  }
  logEvent(analytics, name, params);
}

/** True when all PUBLIC_FIREBASE_* vars are present (build-time check). */
export function hasFirebaseConfigAtBuild(): boolean {
  return readConfig() !== null;
}
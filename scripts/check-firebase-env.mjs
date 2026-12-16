#!/usr/bin/env node
/**
 * Vite inlines PUBLIC_* at build time. Fail CI early if Firebase secrets were not passed.
 * Set SKIP_FIREBASE_ENV_CHECK=1 to build without analytics (not recommended for production deploy).
 */
const required = [
  "PUBLIC_FIREBASE_API_KEY",
  "PUBLIC_FIREBASE_AUTH_DOMAIN",
  "PUBLIC_FIREBASE_PROJECT_ID",
  "PUBLIC_FIREBASE_STORAGE_BUCKET",
  "PUBLIC_FIREBASE_MESSAGING_SENDER_ID",
  "PUBLIC_FIREBASE_APP_ID",
  "PUBLIC_FIREBASE_MEASUREMENT_ID",
];

if (process.env.SKIP_FIREBASE_ENV_CHECK === "1") {
  console.warn("check-firebase-env: skipped (SKIP_FIREBASE_ENV_CHECK=1)");
  process.exit(0);
}

const missing = required.filter((key) => !process.env[key]?.trim());

if (missing.length > 0) {
  console.error(
    "Firebase analytics config missing at build time. These env vars are empty:\n",
    missing.map((k) => `  - ${k}`).join("\n"),
    "\n\nAdd them to .env for local builds, or as GitHub Actions secrets on replcatapp.github.io " +
      "(see .env.example). Then redeploy — analytics does not read runtime env on GitHub Pages.\n",
  );
  process.exit(1);
}

console.log("check-firebase-env: ok (7 PUBLIC_FIREBASE_* vars set)");
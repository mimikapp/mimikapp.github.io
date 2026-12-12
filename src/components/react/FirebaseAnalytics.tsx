import { useEffect } from "react";
import {
  initAnalytics,
  paramsFromAnalyticsElement,
  trackEvent,
} from "../../lib/firebase";

const TRACKABLE = "[data-analytics-event]";

export function FirebaseAnalytics() {
  useEffect(() => {
    void initAnalytics();

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }
      const el = target.closest<HTMLElement>(TRACKABLE);
      if (!el) {
        return;
      }
      const name = el.dataset.analyticsEvent;
      if (!name) {
        return;
      }
      void trackEvent(name, paramsFromAnalyticsElement(el));
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
export type AnalyticsParams = Record<string, string | number | boolean | null | undefined>;

function logAnalytics(payload: { type: "event" | "pageview"; name: string; params?: AnalyticsParams }) {
  if (typeof window === "undefined") {
    return;
  }

  console.info("[analytics]", {
    ...payload,
    timestamp: new Date().toISOString(),
  });
}

export function trackEvent(name: string, params: AnalyticsParams = {}) {
  logAnalytics({ type: "event", name, params });
}

export function trackPageView(path: string) {
  logAnalytics({ type: "pageview", name: path });
}


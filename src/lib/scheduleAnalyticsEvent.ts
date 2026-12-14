export function scheduleAnalyticsEvent(eventName: string) {
  let cancelled = false;

  const timer = window.setTimeout(async () => {
    try {
      const [{ analytics }, { logEvent }] = await Promise.all([
        import("./firebase"),
        import("firebase/analytics"),
      ]);

      if (!cancelled && analytics) {
        logEvent(analytics, eventName);
      }
    } catch (error) {
      console.error("Failed to load Firebase analytics", error);
    }
  }, 2000);

  return () => {
    cancelled = true;
    window.clearTimeout(timer);
  };
}

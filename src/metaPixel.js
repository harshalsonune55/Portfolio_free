/**
 * Safely fires a Meta Pixel standard event if fbq is loaded.
 */
export function trackMetaEvent(eventName, params) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") {
    return;
  }

  if (params && Object.keys(params).length > 0) {
    window.fbq("track", eventName, params);
  } else {
    window.fbq("track", eventName);
  }
}

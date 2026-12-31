export function getSafeRedirectUrl(location) {
  const stateLocation = location.state?.from;
  const requestedUrl =
    (stateLocation &&
      `${stateLocation.pathname}${stateLocation.search || ""}${stateLocation.hash || ""}`) ||
    new URLSearchParams(location.search).get("redirect_url");

  if (!requestedUrl) return "/tasks";

  try {
    const redirectUrl = new URL(requestedUrl, window.location.origin);
    if (redirectUrl.origin !== window.location.origin) return "/tasks";
    if (redirectUrl.pathname === "/") return "/tasks";
    return `${redirectUrl.pathname}${redirectUrl.search}${redirectUrl.hash}`;
  } catch {
    return "/tasks";
  }
}

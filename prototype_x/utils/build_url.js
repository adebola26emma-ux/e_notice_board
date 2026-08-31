export function buildUrl(SITE_URL) {
    // append a changing token so the QR pattern visibly refreshes,
    // while still resolving to the same site (query params are ignored by routing)
    return `${SITE_URL}?t=${Date.now()}`;
}
export const HAS_LOGIN_SHOWN = "has_login_shown";
export const SELECTED_ADDRESS = "selected_address";
export const HAS_DOWNLOAD_APP_SHOWN = "has_download_app_shown";
export const HAS_DOWNLOAD_APP_STRIP_CLOSED = "has_download_app_strip_closed";
export const APP_DOWNLOAD_URL = {
  android: "https://play.google.com/store/apps/details?id=com.shopinger",
  ios: "https://apps.apple.com/in/app/shopinger/id6752764149",
};

// Informational pages where prompts (location, download app) must not auto-open
export const PUBLIC_INFO_PAGE_PATHS = [
  "/about-us",
  "/contact-us",
  "/faqs",
  "/privacy-policy",
  "/terms-and-conditions",
  "/shipping-policy",
  "/payment-policy",
  "/cancellation-and-refund-policy",
  "/minute-delivery-terms-and-conditions",
];

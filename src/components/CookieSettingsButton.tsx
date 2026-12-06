"use client";

export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("mv:open-cookie-banner"))}
      className="hover:text-white"
    >
      Cookie preferences
    </button>
  );
}

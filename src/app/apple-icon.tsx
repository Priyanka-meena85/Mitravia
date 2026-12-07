import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#090914",
          borderRadius: 40,
        }}
      >
        <svg width="132" height="110" viewBox="0 0 48 40" fill="none">
          <defs>
            <linearGradient id="m" x1="4" y1="30" x2="42" y2="10" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#8b6cf0" />
              <stop offset="0.5" stopColor="#8b6cf0" />
              <stop offset="1" stopColor="#7cc4d6" />
            </linearGradient>
          </defs>
          <path
            d="M6.5 29.5C3.2 26.8 6.8 20.5 16.5 15.2C26.4 9.8 37.8 6.5 41.8 9.2C45.3 11.6 40.8 17.8 31.2 23.1C21.6 28.4 10.2 32.3 6.5 29.5Z"
            stroke="url(#m)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M9.5 29.5L13.2 13.8C13.9 10.9 17.5 10.2 19.3 12.6L24 18.9L28.7 12.6C30.5 10.2 34.1 10.9 34.8 13.8L38.5 29.5"
            stroke="url(#m)"
            strokeWidth="5.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="38.5" cy="7.5" r="2.7" fill="#7cc4d6" />
          <path d="M24 23.6L24.95 26.05L27.4 27L24.95 27.95L24 30.4L23.05 27.95L20.6 27L23.05 26.05Z" fill="#ffffff" />
        </svg>
      </div>
    ),
    size
  );
}

import { ImageResponse } from "next/og"

export const size = {
  width: 180,
  height: 180,
}

export const contentType = "image/png"

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#1E1B18",
        borderRadius: 38,
      }}
    >
      <svg
        width="112"
        height="112"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polygon
          points="35.35,25.8 28.65,30.2 17,5"
          fill="#FAF8F5"
          stroke="#FAF8F5"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line
          x1="32"
          y1="28"
          x2="42"
          y2="43.7"
          stroke="#FAF8F5"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle
          cx="46"
          cy="50"
          r="6"
          fill="none"
          stroke="#FAF8F5"
          strokeWidth="4.5"
        />
        <polygon
          points="28.65,25.8 35.35,30.2 47,5"
          fill="#FAF8F5"
          stroke="#FAF8F5"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line
          x1="32"
          y1="28"
          x2="22"
          y2="43.7"
          stroke="#FAF8F5"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle
          cx="18"
          cy="50"
          r="6"
          fill="none"
          stroke="#FAF8F5"
          strokeWidth="4.5"
        />
        <circle cx="32" cy="28" r="3.4" fill="#C98265" />
      </svg>
    </div>,
    {
      ...size,
    }
  )
}

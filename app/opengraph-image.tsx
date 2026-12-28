import { readFile } from "node:fs/promises"
import path from "node:path"
import { ImageResponse } from "next/og"

export const alt = "Velour & Comb — Salon & Wellness Booking"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

const AMPERSAND_PATH =
  "M25.23 54Q21.25 54 18.17 52.46Q15.08 50.92 13.03 48.25Q10.97 45.59 10.24 42.25Q9.50 38.91 10.20 35.37Q10.97 31.84 13.16 29.14Q15.34 26.44 18.36 24.90Q21.38 23.36 24.53 23.36Q26.13 23.36 27.64 23.81Q29.15 24.26 30.31 25.35L26.26 29.08Q25.30 26.70 23.85 25.93Q22.41 25.16 21.19 25.16Q19.52 25.16 18.17 26.28Q16.82 27.41 15.92 29.24Q15.02 31.07 14.51 33.32Q13.86 37.30 14.70 40.58Q15.53 43.85 17.43 46.20Q19.32 48.54 21.93 49.82Q24.53 51.11 27.42 51.11Q31.34 51.11 34.48 49.09Q37.63 47.06 39.62 43.11Q41.61 39.16 41.81 33.38L43.03 33.77Q42.58 40.51 40.14 45.01Q37.69 49.50 33.84 51.75Q29.99 54 25.23 54M12.96 40.77L12.26 40.06Q14.38 38.20 17.17 36.05Q19.97 33.89 22.82 31.55Q25.68 29.21 28.09 26.83Q30.50 24.45 31.98 22.17Q33.46 19.89 33.46 17.84Q33.46 16.55 33.04 15.88Q32.62 15.20 32.04 14.82Q31.46 14.43 31.01 13.95Q30.56 13.47 30.56 12.44Q30.56 11.35 31.24 10.67Q31.91 10 33.01 10Q34.61 10 35.51 11.35Q36.41 12.70 36.41 14.88Q36.41 17.71 34.87 20.50Q33.33 23.30 30.82 25.96Q28.32 28.63 25.23 31.16Q22.15 33.70 18.94 36.11Q15.73 38.52 12.96 40.77M30.37 38.84Q29.67 38.84 29.09 38.39Q28.51 37.94 28.51 36.66Q28.51 34.92 29.63 33.32Q30.76 31.71 32.59 30.68Q34.42 29.66 36.28 29.66Q38.02 29.66 39.85 30.39Q41.68 31.13 43.51 32.13Q45.34 33.12 47.04 33.86Q48.74 34.60 50.16 34.60Q50.99 34.60 51.51 34.25Q52.02 33.89 52.02 33.38Q52.02 32.80 51.63 32.32Q51.25 31.84 50.83 31.33Q50.41 30.81 50.41 30.04Q50.41 29.27 50.89 28.85Q51.38 28.44 52.28 28.44Q53.05 28.44 53.59 28.85Q54.14 29.27 54.14 30.62Q54.14 32.22 53.18 33.86Q52.21 35.50 50.67 36.56Q49.13 37.62 47.27 37.62Q45.66 37.62 43.83 36.82Q42 36.01 40.10 34.99Q38.21 33.96 36.38 33.16Q34.55 32.35 32.94 32.35Q31.91 32.35 31.40 32.77Q30.89 33.19 30.89 33.70Q30.89 34.34 31.21 34.89Q31.53 35.44 31.85 35.98Q32.17 36.53 32.17 37.17Q32.17 37.75 31.79 38.29Q31.40 38.84 30.37 38.84"

export default async function OpenGraphImage() {
  const imageBuffer = await readFile(
    path.join(process.cwd(), "public/images/salon-lounge-day.jpg")
  )
  const bgDataUrl = `data:image/jpeg;base64,${imageBuffer.toString("base64")}`

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#FAF8F5",
        padding: "28px",
        color: "#1E1B18",
      }}
    >
      {/* Inner Editorial Frame */}
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          border: "1px solid #E5DDD2",
          borderRadius: "24px",
          overflow: "hidden",
          background: "#FAF8F5",
        }}
      >
        {/* Left Copy Column with Veiled Salon Photo */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "54px 56px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <img
            src={bgDataUrl}
            alt=""
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background:
                "linear-gradient(125deg, rgba(250, 248, 245, 0.90) 0%, rgba(250, 248, 245, 0.78) 55%, rgba(250, 248, 245, 0.68) 100%)",
            }}
          />

          {/* Brand Lockup */}
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#1E1B18",
                borderRadius: "10px",
              }}
            >
              <svg
                width="40"
                height="40"
                viewBox="0 0 64 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path fill="#C98265" d={AMPERSAND_PATH} />
              </svg>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                fontFamily: "Georgia, serif",
                fontSize: "28px",
                letterSpacing: "-0.02em",
                color: "#1E1B18",
              }}
            >
              <span>Velour</span>
              <span
                style={{
                  color: "#B66E52",
                  fontStyle: "italic",
                  marginLeft: "7px",
                  marginRight: "7px",
                }}
              >
                &amp;
              </span>
              <span>Comb</span>
            </div>
          </div>

          {/* Headline */}
          <div
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontFamily: "Georgia, serif",
                fontSize: "64px",
                lineHeight: 1.02,
                letterSpacing: "-0.03em",
                color: "#1E1B18",
              }}
            >
              <span>Quiet luxury,</span>
              <span>crafted for hair,</span>
              <span>skin, and body.</span>
            </div>
            <div
              style={{
                fontFamily: "sans-serif",
                fontSize: "20px",
                color: "#4D4741",
                letterSpacing: "0.01em",
              }}
            >
              Upfront USD pricing · Online booking · 10 AM – 9 PM
            </div>
          </div>

          {/* Footer Meta */}
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid rgba(30, 27, 24, 0.14)",
              paddingTop: "20px",
              fontFamily: "sans-serif",
              fontSize: "15px",
              color: "#4D4741",
            }}
          >
            <span>Hair · Skin · Nails · Makeup · Grooming · Spa</span>
            <span style={{ color: "#9E573C" }}>velourcomb.vercel.app</span>
          </div>
        </div>

        {/* Right Monogram Panel */}
        <div
          style={{
            width: "360px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "#1E1B18",
            position: "relative",
          }}
        >
          <div
            style={{
              width: "240px",
              height: "240px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(201, 130, 101, 0.35)",
              borderRadius: "9999px",
            }}
          >
            <svg
              width="190"
              height="190"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path fill="#C98265" d={AMPERSAND_PATH} />
            </svg>
          </div>
          <div
            style={{
              position: "absolute",
              bottom: "44px",
              fontFamily: "sans-serif",
              fontSize: "13px",
              letterSpacing: "0.22em",
              color: "#A39A90",
              textTransform: "uppercase",
            }}
          >
            SoHo · New York
          </div>
        </div>
      </div>
    </div>,
    { ...size }
  )
}

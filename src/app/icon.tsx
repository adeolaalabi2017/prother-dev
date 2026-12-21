import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 8,
          backgroundColor: "#0A0A0A",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          width="24"
          height="24"
          fill="none"
        >
          <rect x="4" y="6.5" width="14.5" height="4.75" rx="1.5" fill="#F1EDE4" />
          <rect x="21" y="6.5" width="7" height="4.75" rx="1.5" fill="#FF6A00" fillOpacity="0.55" />
          <rect x="4" y="13.625" width="24" height="4.75" rx="1.5" fill="#FF6A00" />
          <rect x="4" y="20.75" width="12" height="4.75" rx="1.5" fill="#F1EDE4" fillOpacity="0.55" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}

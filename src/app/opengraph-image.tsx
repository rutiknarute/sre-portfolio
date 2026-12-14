import { ImageResponse } from "next/og";
import { profile } from "@/content/site";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Flat graphite card: name, role in the accent, and a few keywords. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#121110",
          color: "#ede8e1",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#a7a098" }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, backgroundColor: "#f26b3a" }} />
          {profile.availability}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ fontSize: 46, marginTop: 20, color: "#f26b3a" }}>{profile.role}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#8a847c" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {["Amazon EKS", "Terraform", "CI/CD", "Observability"].map((tag, index) => (
              <div key={tag} style={{ display: "flex", alignItems: "center", gap: 18 }}>
                {index > 0 ? <div style={{ width: 6, height: 6, borderRadius: 999, backgroundColor: "#35312d" }} /> : null}
                {tag}
              </div>
            ))}
          </div>
          <div style={{ display: "flex" }}>{profile.location}</div>
        </div>
      </div>
    ),
    size,
  );
}

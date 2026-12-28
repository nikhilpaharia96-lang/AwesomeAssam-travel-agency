import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BackpackBuddy",
    short_name: "BackpackBuddy",
    start_url: "/",
    display: "standalone",
    background_color: "#0F3D2E",
    theme_color: "#0F3D2E",
    icons: [{ src: "/hub/tour.webp", sizes: "240x240", type: "image/webp" }],
  };
}

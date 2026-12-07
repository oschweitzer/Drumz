import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DrumZ",
    short_name: "DrumZ",
    description: "A little drum kit simulator.",
    start_url: "/",
    display: "standalone",
    theme_color: "#4169e1",
    background_color: "#ffffff",
    icons: [{ src: "/apple-icon.png", sizes: "100x100", type: "image/png" }],
  };
}

import type { MetadataRoute } from "next";

// PUBLIC_INTERFACE
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Simple Notes",
    short_name: "Notes",
    start_url: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#2563eb",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "32x32 48x48 64x64",
        type: "image/x-icon",
      },
    ],
  };
}

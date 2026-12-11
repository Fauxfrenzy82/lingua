import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LINGUA — Spanish Learning Studio",
  description: "A structured Spanish learning studio with 180 CEFR-informed sessions from A1 to C2, including listening, reading, speaking, writing and assessment.",
  applicationName: "LINGUA",
  authors: [{ name: "Shalom Bakisuula" }],
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "LINGUA" },
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
};
export const viewport: Viewport = {
  themeColor: "#101b19",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}

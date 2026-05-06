import type { Metadata } from "next";
import "@/styles/globals.css";
import { Viewport } from "next";


export const metadata: Metadata = {
  title: "Landingpage Styling Practice",
  description: "Practicing styling the landingpage.",
};


export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

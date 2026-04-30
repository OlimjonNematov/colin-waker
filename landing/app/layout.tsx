import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Colin's Fenestration | Premium Windows & Doors Installation",
  description:
    "Texas's trusted window and door experts. Energy-efficient windows, custom entry doors, patio doors, and professional installation. Free in-home estimates. Call (817) 374-9221.",
  keywords: [
    "windows",
    "doors",
    "window installation",
    "door installation",
    "energy efficient windows",
    "Fort Worth",
    "Texas",
    "Colin's Fenestration",
  ],
  openGraph: {
    title: "Colin's Fenestration | Premium Windows & Doors",
    description:
      "Energy-efficient windows and custom doors with master-craftsman installation. Free estimate: (817) 374-9221",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        style={
          {
            ["--font-inter" as string]: "Inter, system-ui, sans-serif",
            ["--font-display" as string]: "'Playfair Display', Georgia, serif",
          } as React.CSSProperties
        }
      >
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Theme } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "X Share - Local Network File Sharing",
  description: "Share files and text across devices on your local network",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning style={{ colorScheme: "light dark" }}>
      <head>
        <meta name="theme-color" content="#0f0f14" />
      </head>
      <body className="antialiased">
        <Theme accentColor="iris" grayColor="slate" radius="large" appearance="dark">
          {children}
        </Theme>
      </body>
    </html>
  );
}

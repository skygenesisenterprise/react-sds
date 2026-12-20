import type { Metadata } from "next";
import * as React from "react";
import "@skygenesisenterprise/react-sds/main.css";

export const metadata: Metadata = {
  title: "Sky Genesis Enterprise",
  description: "Official Sky Genesis Enterprise website built with React SDS.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="select-none">{children}</body>
    </html>
  );
}

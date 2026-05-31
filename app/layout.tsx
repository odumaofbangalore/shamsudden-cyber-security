import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZEGE ETHICAL CYBER SECURITY",
  description:
    "Enterprise Cyber Defense, Threat Intelligence, Penetration Testing, and Cloud Security Services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
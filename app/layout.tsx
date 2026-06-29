import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CrossChainArbitrage",
  description: "Autonomous cross-chain arbitrage agent settling on Casper",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

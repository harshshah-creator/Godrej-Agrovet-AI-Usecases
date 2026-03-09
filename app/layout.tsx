import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Godrej Agrovet AI Use Cases",
  description:
    "Strategic AI opportunity map for Godrej Agrovet, focused on business value, farmer value, and execution-ready pilot wedges.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

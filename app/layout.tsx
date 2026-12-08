import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inventory",
  description: "Save your dev links, API keys, and guides in one place"
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
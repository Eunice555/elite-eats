import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://eliteeats.example.com"),
  title: "Elite Eats | Taste, Comfort and Quality in Every Dish",
  description:
    "Experience exceptional dining at Elite Eats. Fresh ingredients, artisan cooking, and a warm atmosphere for food lovers, families, and professionals.",
  openGraph: {
    title: "Elite Eats | Taste, Comfort and Quality in Every Dish",
    description:
      "Experience exceptional dining at Elite Eats. Reserve your table or order online.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elite Eats | Taste, Comfort and Quality in Every Dish",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${dmSans.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

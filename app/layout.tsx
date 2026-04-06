// app/layout.tsx
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { GSAPProvider } from "@/lib/utils"; // ✅ Verify this path exists

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: "--font-playfair" 
});

export const metadata: Metadata = {
  title: "Regal Residency | Luxury Hotel in Rawalpindi",
  description: "Experience comfort & luxury at Regal Residency. Affordable elegance in the heart of Rawalpindi on Main Murree Road. Book now for the best rates!",
  keywords: "Hotel Rawalpindi, Luxury Hotel, Regal Residency, Murree Road Hotel, Faizabad Hotel",
  openGraph: {
    title: "Regal Residency | Luxury Hotel in Rawalpindi",
    description: "Experience comfort & luxury at Regal Residency",
    type: "website",
    locale: "en_PK",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable}`}>
        <GSAPProvider>
          {children}
        </GSAPProvider>
      </body>
    </html>
  );
}
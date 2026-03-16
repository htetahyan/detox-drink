import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AquaPop - Fresh Organic Fruit Juice | Natural Energy Drinks",
  description: "AquaPop brings you premium organic fruit juices and natural energy drinks. Fuel your energy, anytime with our fresh kiwi, orange, apple, and strawberry flavors. Healthy living starts with every sip.",
  keywords: "organic juice, fruit juice, natural energy drinks, healthy beverages, kiwi juice, strawberry juice, apple juice, orange juice",
  openGraph: {
    title: "AquaPop - Fresh Organic Fruit Juice",
    description: "Fuel your energy, anytime with our premium organic fruit juices",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${poppins.variable} font-sans antialiased`}
        style={{ fontFamily: "var(--font-poppins), system-ui, sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}

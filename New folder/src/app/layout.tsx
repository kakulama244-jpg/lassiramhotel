import type { Metadata } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Laziz Sweets & Snacks | Fresh Sweets, Crispy Snacks & Birthday Cakes",
  description:
    "Laziz Sweets & Snacks — Fresh samosa, kachori, jalebi, gulab jamun, rasmalai, premium cakes & birthday party bookings. Order online or book your celebration today!",
  keywords: [
    "Laziz Sweets",
    "Indian sweets",
    "samosa",
    "jalebi",
    "gulab jamun",
    "birthday cake",
    "rasmalai",
    "kachori",
    "birthday party booking",
    "online sweet shop",
  ],
  authors: [{ name: "Laziz Sweets & Snacks" }],
  openGraph: {
    title: "Laziz Sweets & Snacks",
    description:
      "Fresh Sweets, Crispy Snacks & Beautiful Birthday Celebrations. Order online or book your party!",
    siteName: "Laziz Sweets & Snacks",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Laziz Sweets & Snacks",
    description:
      "Fresh Sweets, Crispy Snacks & Beautiful Birthday Celebrations.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${playfair.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}

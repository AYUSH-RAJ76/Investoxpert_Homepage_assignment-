import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InvestoXpert | India's #1 Real Estate Partner",
  description:
    "Trusted by 10,000+ property buyers. Discover verified residential and commercial properties across Gurgaon, Noida, Pune, Mumbai, Bangalore, Hyderabad, Kolkata, and Dubai.",
  openGraph: {
    title: "InvestoXpert | India's #1 Real Estate Partner",
    description:
      "Expert real estate advisory, verified Grade-A developers, and end-to-end assistance across India's fastest growing markets.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-[#e51a4b] selection:text-white">
        {children}
      </body>
    </html>
  );
}

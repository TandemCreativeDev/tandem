import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import {
  diatypeRegular,
  diatypeMedium,
  diatypeMonoRegular,
  diatypeMonoMedium,
  diatypeCondensedMedium,
} from "@/fonts/fonts";

export const metadata: Metadata = {
  metadataBase: new URL("https://runintandem.com"),
  title: {
    default: "Tandem Creative Dev",
    template: "%s | Tandem Creative Dev",
  },
  description:
    "Tandem is a creative development agency who prioritise human-centered design, based in London.",
  openGraph: {
    type: "website",
    siteName: "Tandem Creative Dev",
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${diatypeRegular.variable} ${diatypeMedium.variable} ${diatypeMonoRegular.variable} ${diatypeMonoMedium.variable} ${diatypeCondensedMedium.variable} scroll-smooth`}
    >
      <body className="font-tandem-regular antialiased relative">
        <a href="#main" className="skip-link">Skip to main content</a>
        <Toaster position="bottom-center" />
        {children}
      </body>
    </html>
  );
}

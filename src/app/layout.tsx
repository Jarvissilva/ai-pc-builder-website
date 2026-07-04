import "./style.css";
import type { Metadata } from "next";
import { Audiowide } from "next/font/google";
import Script from "next/script";

const AudioWideFont = Audiowide({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const isProduction = process.env.NODE_ENV === "production";

export const metadata: Metadata = {
  metadataBase: new URL("https://aipcbuilder.tech"),
  title: {
    default: "AiPcBuilder - AI PC Parts Picker",
    template: "%s - AiPcBuilder",
  },
  verification: {
    google: "Ux5AS40irW_lzCreNYq45-EpYONWfzoH7PON7OM6ZdY",
    other: {
      "msvalidate.01": "A3B2C9330CA71C599E0A7C2F04A22CE9",
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "AiPcBuilder",
    title: "AiPcBuilder - AI PC Parts Picker",
    description:
      "Choose compatible PC parts for gaming, streaming, and workstation builds in a few quick questions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${AudioWideFont.className} min-h-full flex flex-col`}>
        {children}
      </body>
      {isProduction && (
        <>
          <Script
            async
            src="https://www.googletagmanager.com/gtag/js?id=G-YTLWSP1LN8"
          />
          <Script id="google-analytics">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-YTLWSP1LN8');
            `}
          </Script>
        </>
      )}
    </html>
  );
}

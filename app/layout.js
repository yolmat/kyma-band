import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Kyma - Banda",
  description: "Banda Cristã Kyma",
  keywords: ["Banda", "Kyma", "Musica", "Quadrangular", "Musica"],
  openGraph: {
    title: "Kyma - Banda",
    description: "Banda Cristã Kyma",
    url: "https://banda.triakyma.com.br/",
    siteName: "kyma - Banda",
    images: [
      {
        url: "kymaLight.png",
        width: 1200,
        height: 630,
        alt: "Logo Kyma",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/kymaDark.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

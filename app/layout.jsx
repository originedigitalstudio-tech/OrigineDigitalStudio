import "./globals.css";
import Script from "next/script";

export const metadata = {
  title: "Origine | Prima ascoltiamo, poi creiamo",
  description:
    "Origine aiuta professionisti, creator e aziende a comunicare online con empatia, creativita e chiarezza.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body>
        {children}
        <Script src="https://cdn.iubenda.com/iubenda.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}

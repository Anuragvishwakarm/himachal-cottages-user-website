import "./globals.css";
import "leaflet/dist/leaflet.css";


export const metadata = {
  title:
    "Himachal Cottages — Premium Villas in Himachal Pradesh",

  description:
    "Explore premium villas, cottages and mountain homes across Himachal Pradesh.",

  keywords:
    "Himachal cottages, luxury villas Himachal, Kasauli villas, weekend homes Himachal, mountain homes",

  openGraph: {
    title:
      "Himachal Cottages — Premium Mountain Homes",

    description:
      "Discover premium villas and cottages across Kasauli, Shimla, Manali and Himachal Pradesh.",

    type: "website",
  },
};


export default function RootLayout({
  children,
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />

        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>

      <body>{children}</body>
    </html>
  );
}
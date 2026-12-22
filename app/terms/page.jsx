import Navbar from "../_components/Navbar";
import Footer from "../_components/Footer";
import Terms from "./terms";
import { alternateLocales } from "../_data/seo";

export const metadata = {
  metadataBase: new URL("https://devolasolutions.com"),
  title: "Terms of Service | Devola Solutions",
  description:
    "The terms that govern using devolasolutions.com and working with Devola Solutions on a web development or mobile app project.",
  keywords: [
    "Devola Solutions terms of service",
    "Devola Solutions terms and conditions",
    "web development agency terms of service",
  ],
  authors: [{ name: "Devola Solutions", url: "https://devolasolutions.com" }],
  creator: "Devola Solutions",
  publisher: "Devola Solutions",
  robots: { index: true, follow: true },
  alternates: { canonical: "/terms" },
  openGraph: {
    type: "website",
    url: "https://devolasolutions.com/terms",
    siteName: "Devola Solutions",
    title: "Terms of Service | Devola Solutions",
    description:
      "The terms that govern using devolasolutions.com and working with Devola Solutions on a web development or mobile app project.",
    locale: "en_NG",
    alternateLocale: alternateLocales,
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | Devola Solutions",
    description:
      "The terms that govern using devolasolutions.com and working with Devola Solutions on a project.",
    creator: "@devolasolutions",
  },
};

export default function Page() {
  return (
    <div>
      <Navbar />
      <main>
        <Terms />
      </main>
      <Footer />
    </div>
  );
}

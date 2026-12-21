import { Suspense } from "react";
import Navbar from "../_components/Navbar";
import Footer from "../_components/Footer";
import Contact from "./contact";
import { alternateLocales } from "../_data/seo";

export const metadata = {
  metadataBase: new URL("https://devolasolutions.com"),
  title: "Contact Devola Solutions | Get a Free Project Quote | Nigeria Digital Agency",
  description:
    "Ready to build? Contact Devola Solutions for a free quote on your website or mobile app. We respond within 24 hours. Based in Nigeria.",
  keywords: [
    "hire web developer Nigeria",
    "hire mobile app developer Nigeria",
    "hire Next.js developer",
    "hire React Native developer",
    "hire full stack developer Nigeria",
    "web developer for hire Nigeria",
    "mobile app developer for hire Nigeria",
    "contact Devola Solutions",
    "get website quote Nigeria",
    "mobile app development quote Nigeria",
    "free project quote Nigeria",
    "start a project Nigeria",
    "work with us Nigeria digital agency",
  ],
  authors: [{ name: "Devola Solutions", url: "https://devolasolutions.com" }],
  creator: "Devola Solutions",
  publisher: "Devola Solutions",
  robots: { index: true, follow: true },
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: "https://devolasolutions.com/contact",
    siteName: "Devola Solutions",
    title: "Contact Devola Solutions | Free Project Quote | Nigeria",
    description:
      "Tell us about your project — website or app. We'll respond within 24 hours with a clear quote and timeline.",
    locale: "en_NG",
    alternateLocale: alternateLocales,
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Devola Solutions | Free Quote",
    description:
      "Website · App. Tell us what you need — free quote, 24-hour response. Nigerian digital agency.",
    creator: "@devolasolutions",
  },
};

export default function Page() {
  return (
    <div>
      <Navbar />
      <Suspense fallback={null}>
        <Contact />
      </Suspense>
      <Footer />
    </div>
  );
}

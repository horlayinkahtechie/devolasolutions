import Navbar from "../_components/Navbar";
import Footer from "../_components/Footer";
import PrivacyPolicy from "./privacy-policy";
import { alternateLocales } from "../_data/seo";

export const metadata = {
  metadataBase: new URL("https://devolasolutions.com"),
  title: "Privacy Policy | Devola Solutions",
  description:
    "How Devola Solutions collects, uses, and protects your information when you use devolasolutions.com, submit the contact form, or book a call.",
  keywords: [
    "Devola Solutions privacy policy",
    "Devola Solutions data protection",
    "web development agency privacy policy",
  ],
  authors: [{ name: "Devola Solutions", url: "https://devolasolutions.com" }],
  creator: "Devola Solutions",
  publisher: "Devola Solutions",
  robots: { index: true, follow: true },
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    type: "website",
    url: "https://devolasolutions.com/privacy-policy",
    siteName: "Devola Solutions",
    title: "Privacy Policy | Devola Solutions",
    description:
      "How Devola Solutions collects, uses, and protects your information when you use devolasolutions.com, submit the contact form, or book a call.",
    locale: "en_NG",
    alternateLocale: alternateLocales,
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Devola Solutions",
    description:
      "How Devola Solutions collects, uses, and protects your information when you use devolasolutions.com.",
    creator: "@devolasolutions",
  },
};

export default function Page() {
  return (
    <div>
      <Navbar />
      <main>
        <PrivacyPolicy />
      </main>
      <Footer />
    </div>
  );
}

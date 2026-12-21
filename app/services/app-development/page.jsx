import Navbar from "../../_components/Navbar";
import Footer from "../../_components/Footer";
import AppDevelopment from "./app-development";
import { alternateLocales } from "../../_data/seo";

export const metadata = {
  metadataBase: new URL("https://devolasolutions.com"),
  title: "Mobile App Development Nigeria | iOS & Android | React Native | Devola Solutions",
  description:
    "iOS & Android apps built with React Native — one codebase, two stores. MVPs to full-scale fintech, logistics, e-commerce & health apps. Nigerian dev team, App Store submission included.",
  keywords: [
    "mobile app development company Nigeria",
    "app developer Lagos",
    "React Native developer Nigeria",
    "iOS app developer Nigeria",
    "Android app developer Nigeria",
    "fintech app development Nigeria",
    "e-commerce app development Nigeria",
    "logistics app development Nigeria",
    "health app developer Nigeria",
    "MVP app development Nigeria",
    "cross-platform app development Nigeria",
    "custom mobile app Nigeria",
    "app development agency Lagos",
    "App Store submission Nigeria",
    "Google Play developer Nigeria",
    "Devola app development",
    "build a mobile app for my business",
    "hire an app developer Nigeria",
    "app design and development Nigeria",
    "on-demand app developer Nigeria",
    "delivery app developer Nigeria",
    "social app developer Nigeria",
    "app developer for startups Nigeria",
    "build an app from scratch Nigeria",
    "app prototype developer Nigeria",
    "native app developer Nigeria",
    "booking app developer Nigeria",
    "hire a mobile app developer in the US",
    "hire a mobile app developer in the UK",
    "hire a mobile app developer in Canada",
    "hire a mobile app developer in Germany",
    "hire a mobile app developer in the Netherlands",
    "hire a mobile app developer in Spain",
    "outsource app development to Nigeria",
    "React Native app development agency",
    "best mobile app development company Nigeria",
    "top app developers in Lagos",
    "Expo app development",
    "app developer for hire",
    "mobile app backend development Nigeria",
    "scalable mobile app development",
    "mobile app development company for startups",
    "push notification app development",
    "mobile app maintenance and support Nigeria",
    "mobile app UI UX design and development",
    "app development company near me",
    "hire a React Native developer",
  ],
  authors: [{ name: "Devola Solutions", url: "https://devolasolutions.com" }],
  creator: "Devola Solutions",
  publisher: "Devola Solutions",
  robots: { index: true, follow: true },
  alternates: { canonical: "/services/app-development" },
  openGraph: {
    type: "website",
    url: "https://devolasolutions.com/services/app-development",
    siteName: "Devola Solutions",
    title: "Mobile App Development Nigeria | iOS & Android | Devola Solutions",
    description:
      "React Native apps for iOS & Android — one codebase, two platforms. Fintech, logistics, e-commerce & health apps. App Store & Play Store submission included, delivered remotely to clients in Nigeria, the US, UK, Canada, Germany, the Netherlands and Spain.",
    locale: "en_NG",
    alternateLocale: alternateLocales,
  },
  twitter: {
    card: "summary_large_image",
    title: "Mobile App Development Nigeria | Devola Solutions",
    description:
      "iOS & Android via React Native. Fintech · E-commerce · Logistics · Health. One codebase, two platforms. Nigerian dev team — App Store submission included.",
    creator: "@devolasolutions",
  },
};

export default function Page() {
  return (
    <div>
      <Navbar />
      <AppDevelopment />
      <Footer />
    </div>
  );
}

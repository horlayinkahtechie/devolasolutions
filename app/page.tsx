import type { Metadata } from "next";
import { alternateLocales, internationalReach } from "./_data/seo";
import Hero from "./_components/Hero";
import TrustBar from "./_components/TrustBar";
import Services from "./_components/Services";
import SolutionsCatalog from "./_components/SolutionsCatalog";
import WhyUs from "./_components/WhyUs";
import FinalCTA from "./_components/FinalCTA";
import Navbar from "./_components/Navbar";
import FAQs from "./_components/FAQs";
import Portfolio from "./_components/Portfolio";
import Footer from "./_components/Footer";
import About from "./_components/About";
import ClientStoryShowcase from "./_components/ClientStoryShowcase";

export const metadata: Metadata = {
  metadataBase: new URL("https://devolasolutions.com"),
  title: "Devola Solutions | Hire a Web & Mobile App Developer in Nigeria",
  description: `Hire Devola Solutions to build your website or mobile app — a full-stack Nigerian dev team building fast websites, iOS & Android apps, brand identities, and handling CAC business registration at fixed, transparent prices. Serving clients across ${internationalReach}.`,
  keywords: [
    "hire web developer Nigeria",
    "hire mobile app developer Nigeria",
    "hire Next.js developer",
    "hire React Native developer",
    "hire full stack developer Nigeria",
    "digital agency Nigeria",
    "web development company Nigeria",
    "mobile app development company Nigeria",
    "website developer Lagos",
    "app developer Lagos",
    "graphic design Nigeria",
    "CAC business registration Nigeria",
    "affordable website Nigeria",
    "e-commerce website Nigeria",
    "Nigeria tech company",
    "Devola Solutions",
    "Website Developer in the UK",
    "Mobile App Developer in the UK",
    "Web Development Company in the UK",
    "Mobile App Development Company in the UK",
    "Digital Agency in the UK",
    "Website Developer in the US",
    "Mobile App Developer in the US",
    "Web Development Company in the US",
    "Mobile App Development Company in the US",
    "Digital Agency in the US",
    "Website Developer in Canada",
    "Mobile App Developer in Canada",
    "Web Development Company in Canada",
    "Mobile App Development Company in Canada",
    "Digital Agency in Canada",
    "Website Developer in Germany",
    "Mobile App Developer in Germany",
    "Web Development Company in Germany",
    "Digital Agency in Germany",
    "Website Developer in the Netherlands",
    "Mobile App Developer in the Netherlands",
    "Web Development Company in the Netherlands",
    "Digital Agency in the Netherlands",
    "Website Developer in Spain",
    "Mobile App Developer in Spain",
    "Web Development Company in Spain",
    "Digital Agency in Spain",
    "outsource web development to Nigeria",
    "remote web developer for hire",
    "international web development agency",
    "Professional Website Developer",
    "Professional Mobile App Developer",
    "Professional Web Development Company",
    "Professional Mobile App Development Company",
    "Professional Digital Agency",
    "build a website for my business",
    "build a mobile app",
    "website design company",
    "app development company",
    "startup website developer",
    "small business website design",
    "custom software development",
    "web app developer",
    "SaaS developer Nigeria",
    "UI UX design agency",
    "logo and branding designer",
    "website and app development company",
    "who builds websites and apps",
    "full service digital agency",
    "website designer for small business",
    "custom web application developer",
    "Web development agency",
    "Mobile app development agency",
    "Website development agency",
    "Mobile application development agency",
    "Web design and development company",
    "Mobile app design and development company",
    "Website design and development company",
    "Mobile application design and development company",
    "Web development services",
    "Mobile app development services",
    "Website development services",
    "Mobile application development services",
    "Web design and development services",
    "Mobile app design and development services",
    "Website design and development services",
    "Mobile application design and development services",
  ],
  authors: [{ name: "Devola Solutions", url: "https://devolasolutions.com" }],
  creator: "Devola Solutions",
  publisher: "Devola Solutions",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://devolasolutions.com",
    siteName: "Devola Solutions",
    title: "Devola Solutions | Hire a Web & Mobile App Developer in Nigeria",
    description: `Nigeria's full-stack digital agency — hire us for websites, apps, branding & business registration under one roof. Fixed prices, no hidden fees. Working remotely with clients across ${internationalReach}.`,
    locale: "en_NG",
    alternateLocale: alternateLocales,
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire a Web & Mobile App Developer | Devola Solutions Nigeria",
    description:
      "Websites · Mobile apps · Brand identity · CAC Registration. Fixed prices, Nigerian team, world-class delivery — serving Nigeria, the US, UK, Canada, Germany, the Netherlands and Spain.",
    creator: "@devolasolutions",
    site: "@devolasolutions",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5F5F7]">
      <Navbar />
      <Hero />
      <TrustBar />
      <Services />
      <WhyUs />
      <Portfolio  />
      <About />
      <SolutionsCatalog />
      <FAQs />
      <ClientStoryShowcase fixedHref="/portfolio/dwelcore" />
      <FinalCTA />

      <Footer />
    </main>
  );
}

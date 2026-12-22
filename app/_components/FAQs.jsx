"use client";

import { useState } from "react";

const faqData = {
  "Web Development": [
    {
      q: "How long does a website take to build?",
      a: "Most business websites launch in under a week. More complex builds — custom features, integrations, or larger e-commerce sites — can take up to 6 weeks. We'll give you a precise timeline after our initial discovery call.",
    },
    {
      q: "What technologies do you use?",
      a: "We build primarily with Next.js, React, Tailwind CSS, and Firebase. This stack gives you fast load times, great SEO out of the box, and a codebase that scales as your business grows.",
    },
    {
      q: "Will my website be SEO-optimized?",
      a: "Yes. Every site we build includes technical SEO fundamentals, semantic HTML, optimised metadata, structured data, fast Core Web Vitals scores, and proper sitemap/robots configuration.",
    },
    {
      q: "How do we handle payments?",
      a: "We typically work on a 60/40 basis: A 60% deposit to secure your slot in our production calendar and 40% upon project completion. Large custom projects can use an agreed milestone schedule instead.",
    },
    {
      q: "Do you offer hosting and ongoing maintenance?",
      a: "We set up and configure hosting on high-performance platforms like Vercel, AWS, or Netlify. Ongoing maintenance packages are available to cover updates, security patches, and performance monitoring.",
    },
    {
      q: "Can you redesign my existing website?",
      a: "Absolutely. We specialise in modernising legacy sites — improving speed, design, and conversion rates — while preserving your brand identity and migrating your existing content.",
    },
  ],
  "Mobile App": [
    {
      q: "Do you build for both iOS and Android?",
      a: "Yes. We use React Native, which produces a single codebase that runs natively on both iOS and Android, significantly reducing cost and time to market compared to building two separate apps.",
    },
    {
      q: "How long does a mobile app take to build?",
      a: "A standard app with core features typically takes 8–16 weeks from design sign-off to App Store submission. More complex apps with custom backends or real-time features may take longer.",
    },
    {
      q: "Do you handle App Store and Google Play submission?",
      a: "Yes, we manage the full submission process for both platforms, including setting up developer accounts, writing store listings, and ensuring your app meets all review guidelines.",
    },
    {
      q: "How do we handle payments?",
      a: "Mobile apps work on a 40/20/20/20 basis: a 40% deposit to secure your slot in our production calendar, then three 20% milestone payments as development progresses, with the final 20% due on completion.",
    },
    {
      q: "What if I already have wireframes or a Figma design?",
      a: "Great, we can work directly from your existing files and move straight into development. If the designs need refinement before build, our design team can take care of that first.",
    },
    {
      q: "Do you provide post-launch support?",
      a: "Yes. We offer maintenance packages covering OS compatibility updates, bug fixes, performance monitoring, and incremental feature releases after your initial launch.",
    },
  ],
};

const tabs = Object.keys(faqData);

export default function FAQs({ defaultTab = null }) {
  const [activeTab, setActiveTab] = useState(
    defaultTab && tabs.includes(defaultTab) ? defaultTab : tabs[0],
  );
  const [openIndex, setOpenIndex] = useState(null);

  const switchTab = (tab) => {
    setActiveTab(tab);
    setOpenIndex(null);
  };

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="py-24 px-5 md:px-10 bg-[#fafafa]">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-14 pb-12 border-b border-slate-200">
          <div className="inline-flex items-center gap-2.5 mb-5">
            <span className="w-6 h-0.5 bg-[#FF5C00] rounded-full" />
            <span className="text-[#FF5C00] text-[11px] font-bold uppercase tracking-widest">FAQs</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.05]">
              Common<br />Questions
            </h2>
            <p className="text-slate-500 leading-relaxed max-w-xs text-sm">
              Select a service below to see answers to the questions we get asked most.
            </p>
          </div>
        </div>

        {/* Tab pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => switchTab(tab)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 ${
                activeTab === tab
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-white border border-slate-200 text-slate-500 hover:border-slate-300 hover:text-slate-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Accordion */}
        <div className="space-y-2.5">
          {faqData[activeTab].map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen ? "border-slate-200 shadow-md shadow-slate-900/5" : "border-slate-100 shadow-sm"
                }`}
              >
                <button
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none"
                >
                  <span className="text-[15px] font-bold text-slate-900 leading-snug">{faq.q}</span>
                  <span
                    className={`w-7 h-7 rounded-full border flex items-center justify-center text-base font-light shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "bg-[#FF5C00] border-[#FF5C00] text-white rotate-45"
                        : "border-slate-200 text-[#FF5C00]"
                    }`}
                  >
                    +
                  </span>
                </button>

                <div
                  id={`faq-panel-${i}`}
                  className={`transition-all duration-300 ease-in-out grid ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6">
                      <div className="h-px bg-slate-100 mb-4" />
                      <p className="text-slate-500 leading-relaxed text-sm">{faq.a}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-sm text-slate-400">
          Still have questions?{" "}
          <a href="/contact" className="text-slate-900 font-bold hover:text-[#FF5C00] transition-colors duration-200">
            Send us a message →
          </a>
        </p>
      </div>
    </section>
  );
}

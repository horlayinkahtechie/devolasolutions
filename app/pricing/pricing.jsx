import Link from "next/link";
import { BiGlobe } from "react-icons/bi";
import FinalCTA from "../_components/FinalCTA";
import SolutionsCatalog from "../_components/SolutionsCatalog";
import OwnershipNote from "../_components/OwnershipNote";

const Label = ({ text }) => (
  <div className="inline-flex items-center gap-2.5 mb-5">
    <span className="w-6 h-0.5 bg-[#FF5C00] inline-block rounded-full" />
    <span className="text-[#FF5C00] text-xs font-bold uppercase tracking-widest">
      {text}
    </span>
  </div>
);

const quickNav = [
  { id: "solutions", icon: <BiGlobe />, label: "Websites & Apps" },
];

const guarantees = [
  {
    title: "No hidden fees",
    desc: "Service fees are fixed. Third-party costs are billed at exact cost — zero markup.",
  },
  {
    title: "Never full payment upfront",
    desc: "Websites are 60% upfront / 40% on delivery; mobile apps are 40% upfront with three 20% milestones. You never pay in full before you've seen a finished product.",
  },
  {
    title: "Full ownership on delivery",
    desc: "Source code, design files, and every account — domain, hosting, database, storage — transfer to you on final handover.",
  },
  {
    title: "10% NGO & startup discount",
    desc: "Registered non-profits and early-stage startups receive 10% off any service.",
  },
];

export default function Pricing() {
  return (
    <div className="bg-[#fafafa]">
      {/* ══════════════════════════════
          HERO
      ══════════════════════════════ */}
      <section className="relative overflow-hidden px-6 md:px-12 pt-36 pb-24">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-orange-100 rounded-full blur-[140px] opacity-60 pointer-events-none" />
        <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-blue-50 rounded-full blur-[120px] opacity-40 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <nav className="flex items-center gap-1.5 text-xs text-slate-400 font-medium mb-10">
            <Link href="/" className="hover:text-[#FF5C00] transition-colors duration-200">Home</Link>
            <span className="text-slate-300">›</span>
            <span className="text-slate-700 font-bold">Pricing</span>
          </nav>

          <div className="max-w-3xl">
            <Label text="Pricing" />
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 leading-[1.0] mb-6">
              Priced by Type.
              <br />
              <span className="text-[#FF5C00]">No Guesswork.</span>
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed max-w-xl">
              No generic estimates — a fixed price for exactly what you&apos;re
              building. Third-party costs are always billed at exact cost, no
              markups, ever.
            </p>
          </div>

          {/* Quick nav pills */}
          <div className="flex flex-wrap gap-3 mt-10">
            {quickNav.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-600 text-sm font-bold px-5 py-2.5 rounded-full hover:border-[#FF5C00] hover:text-[#FF5C00] transition-all duration-200"
              >
                <span className="text-base">{s.icon}</span>
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          GUARANTEE STRIP
      ══════════════════════════════ */}
      <section className="border-t border-b border-slate-100 bg-white py-10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {guarantees.map((g) => (
            <div key={g.title} className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-black shrink-0 mt-0.5">
                ✓
              </span>
              <div>
                <p className="text-sm font-black text-slate-900">{g.title}</p>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  {g.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════
          WEBSITE & APP PRICING BY TYPE
      ══════════════════════════════ */}
      <SolutionsCatalog
        id="solutions"
        heading="Website & App Pricing by Type"
        subheading="Every website and mobile-app type below has a fixed starting price and a full feature breakdown on its own page — no forms, nothing hidden."
      />

      {/* ══════════════════════════════
          PAYMENT TERMS
      ══════════════════════════════ */}
      <section className="py-16 px-6 md:px-12 border-t border-slate-100">
        <div className="max-w-5xl mx-auto">
          <div className="bg-slate-900 rounded-3xl p-10 md:p-14 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-slate-800 rounded-full px-4 py-2 mb-6">
                <span className="w-2 h-2 rounded-full bg-[#FF5C00] shrink-0" />
                <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                  Payment Terms
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight mb-4">
                How Payment
                <br />
                Works at Devola.
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                We never ask for full payment before you&apos;ve seen results.
                Our structure protects both sides and keeps the project moving.
              </p>
            </div>
            <div className="space-y-5">
              {[
                {
                  step: "Web",
                  title: "Websites — 60/40",
                  desc: "60% upfront after scope sign-off, 40% on final delivery before handover of source code, files, and login credentials.",
                },
                {
                  step: "App",
                  title: "Mobile apps — 40/20/20/20",
                  desc: "40% upfront to begin, then three 20% milestone payments through development, with the final 20% due on completion.",
                },
                {
                  step: "Alt",
                  title: "Milestone billing",
                  desc: "Very large custom builds can use a fully agreed milestone schedule instead.",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#FF5C00] flex items-center justify-center text-white text-xs font-black shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">{item.title}</p>
                    <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          OWNERSHIP / ACCOUNT HANDOVER
      ══════════════════════════════ */}
      <section className="py-16 px-6 md:px-12 border-t border-slate-100">
        <div className="max-w-5xl mx-auto">
          <OwnershipNote />
        </div>
      </section>

      {/* ══════════════════════════════
          PRICING FAQs
      ══════════════════════════════ */}
      <section className="py-24 px-6 md:px-12 border-t border-slate-100">
        <div className="max-w-3xl mx-auto">
          <div className="mb-12">
            <Label text="Pricing FAQs" />
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 leading-[1.05]">
              Common Pricing
              <br />
              Questions.
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Are these prices fixed or can they change?",
                a: "Website and app-type prices are fixed for the exact scope listed on that type's page — no vague estimates. You get a written quote before any work begins.",
              },
              {
                q: "What's not included in the service fee?",
                a: "Domain registration, web hosting, Apple/Google developer account fees, and any third-party software subscriptions are billed separately at exact cost with zero markup.",
              },
              {
                q: "Can I add features or upgrade later?",
                a: "Additional features beyond the listed scope are quoted separately and added on top of the price.",
              },
              {
                q: "Do you offer payment in instalments?",
                a: "Websites use 60% upfront and 40% on delivery. Mobile apps use 40% upfront and three 20% milestone payments. Large custom projects use an agreed milestone schedule. We don't offer open-ended instalment plans beyond the project agreement.",
              },
              {
                q: "What happens if my project goes over scope?",
                a: "Any work outside the agreed scope is quoted separately as a written change request — with a clear price and timeline impact — before we act on it. No surprise invoices.",
              },
            ].map((f) => (
              <div
                key={f.q}
                className="bg-white border border-slate-100 rounded-2xl px-7 py-6 hover:shadow-sm hover:border-slate-200 transition-all duration-200"
              >
                <h3 className="text-sm font-black text-slate-900 mb-2">
                  {f.q}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}

import Link from "next/link";

const Label = ({ text }) => (
  <div className="inline-flex items-center gap-2.5 mb-5">
    <span className="w-6 h-0.5 bg-[#FF5C00] inline-block rounded-full" />
    <span className="text-[#FF5C00] text-xs font-bold uppercase tracking-widest">
      {text}
    </span>
  </div>
);

const Section = ({ title, children }) => (
  <div className="py-10 border-t border-slate-100 first:border-t-0 first:pt-0">
    <h2 className="text-xl md:text-2xl font-black tracking-tight text-slate-900 mb-4">
      {title}
    </h2>
    <div className="space-y-4 text-sm md:text-[15px] text-slate-500 leading-relaxed">
      {children}
    </div>
  </div>
);

const Terms = () => {
  return (
    <div className="bg-[#fafafa]">
      {/* ══════════════════════════════
          HERO
      ══════════════════════════════ */}
      <section className="relative overflow-hidden px-6 md:px-12 pt-36 pb-16">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-orange-100 rounded-full blur-[140px] opacity-60 pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-slate-500 font-medium mb-10">
            <Link href="/" className="hover:text-[#FF5C00] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-900 font-bold">Terms of Service</span>
          </div>

          <Label text="Legal" />
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.05] mb-6">
            Terms of Service
          </h1>
          <p className="text-slate-500 text-sm">Last updated: December 2026</p>
        </div>
      </section>

      {/* ══════════════════════════════
          CONTENT
      ══════════════════════════════ */}
      <section className="py-4 px-6 md:px-12 border-t border-slate-100 bg-white">
        <div className="max-w-3xl mx-auto">
          <Section title="1. Acceptance of these terms">
            <p>
              These Terms of Service (&quot;Terms&quot;) govern your use of{" "}
              <strong className="text-slate-900">
                devolasolutions.com
              </strong>{" "}
              and any web development or mobile app development project you
              engage Devola Solutions (&quot;Devola,&quot; &quot;we,&quot;
              &quot;us&quot;) to deliver. By using our site, submitting an
              enquiry, or engaging us for a project, you agree to these
              Terms. Where a signed project proposal or agreement conflicts
              with anything here, the signed agreement governs that
              specific project.
            </p>
          </Section>

          <Section title="2. Services we provide">
            <p>
              Devola Solutions is a CAC Registered Nigerian agency (RC
              9717931) providing two services:{" "}
              <strong className="text-slate-900">Web Development</strong>{" "}
              and{" "}
              <strong className="text-slate-900">
                Mobile App Development
              </strong>
              . Exact scope, features, and pricing for each project type are
              published on our{" "}
              <Link
                href="/pricing"
                className="text-slate-900 font-bold hover:text-[#FF5C00]"
              >
                Pricing
              </Link>{" "}
              page and confirmed in writing before any work begins.
            </p>
          </Section>

          <Section title="3. Quotes, proposals &amp; agreements">
            <p>
              Every project starts with a discovery call, followed by a
              written proposal covering scope, deliverables, timeline, and
              price. Work only begins once that proposal is agreed and, for
              larger or custom projects, a written agreement is signed. Any
              work requested outside the agreed scope is treated as a change
              request, quoted separately with its own price and timeline
              impact, before we act on it.
            </p>
          </Section>

          <Section title="4. Payment terms">
            <p>
              Unless a signed agreement states otherwise, our standard
              payment structures are:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-slate-900">Websites:</strong> 60%
                upfront to begin work, 40% on final delivery, before
                handover of source code, files, and login credentials.
              </li>
              <li>
                <strong className="text-slate-900">Mobile apps:</strong> 40%
                upfront to begin work, then three 20% milestone payments as
                development progresses, with the final 20% due on
                completion.
              </li>
              <li>
                <strong className="text-slate-900">
                  Large custom builds:
                </strong>{" "}
                may instead use a fully custom milestone schedule, agreed in
                writing at the start of the project.
              </li>
            </ul>
            <p>
              Domain registration, hosting, Apple/Google developer account
              fees, and any third-party software subscriptions are billed
              separately at exact cost, with no markup.
            </p>
          </Section>

          <Section title="5. Project timelines">
            <p>
              Timeline estimates (for example, those on our{" "}
              <Link
                href="/how-we-work"
                className="text-slate-900 font-bold hover:text-[#FF5C00]"
              >
                How We Work
              </Link>{" "}
              page) are realistic projections based on typical projects of
              that scope, starting from scope sign-off — not from initial
              enquiry. They are not a guaranteed delivery date: delays
              caused by pending client feedback, late content/assets, or
              scope changes are not included in the original estimate.
            </p>
          </Section>

          <Section title="6. Ownership &amp; intellectual property">
            <p>
              Once a project is fully paid for, all source code, design
              files, and accounts created for the project (domain, hosting,
              database, storage, and similar) are transferred to and owned
              by you in full. Before final payment, all work product remains
              the property of Devola Solutions.
            </p>
          </Section>

          <Section title="7. Your responsibilities">
            <p>
              Timely delivery depends on you too. You agree to provide
              requested content, assets, feedback, and approvals in a
              reasonable time, and to keep any accounts or credentials you
              control (domain registrar, app store accounts, etc.) in good
              standing where they&apos;re needed for the project.
            </p>
          </Section>

          <Section title="8. Acceptable use of this website">
            <p>
              You agree not to misuse devolasolutions.com — including
              attempting to gain unauthorised access to it, disrupting its
              operation, or scraping it for purposes other than ordinary
              browsing. All content on this site, including text, graphics,
              and portfolio material, is owned by Devola Solutions or used
              with permission, and may not be reproduced without our
              consent.
            </p>
          </Section>

          <Section title="9. Limitation of liability">
            <p>
              We deliver every project with care and stand behind our work,
              but to the fullest extent permitted by law, Devola Solutions
              is not liable for indirect, incidental, or consequential
              damages arising from your use of our site or our services.
              Our total liability for any project is limited to the amount
              paid for that project.
            </p>
          </Section>

          <Section title="10. Termination">
            <p>
              Either party may end an ongoing engagement in line with the
              terms of the signed project agreement. Work completed and
              amounts due up to the point of termination remain payable.
            </p>
          </Section>

          <Section title="11. Governing law">
            <p>
              These Terms are governed by the laws of the Federal Republic
              of Nigeria, without regard to conflict-of-law principles.
            </p>
          </Section>

          <Section title="12. Changes to these terms">
            <p>
              We may update these Terms from time to time. The &quot;Last
              updated&quot; date at the top of this page reflects the most
              recent revision. Continued use of our site after an update
              means you accept the revised Terms.
            </p>
          </Section>

          <Section title="13. Contact us">
            <p>
              Questions about these Terms? Reach us at{" "}
              <a
                href="mailto:contact@devolasolutions.com"
                className="text-slate-900 font-bold hover:text-[#FF5C00]"
              >
                contact@devolasolutions.com
              </a>{" "}
              or{" "}
              <a
                href="https://wa.me/2348169415526"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-900 font-bold hover:text-[#FF5C00]"
              >
                +234 816 941 5526
              </a>{" "}
              on WhatsApp.
            </p>
          </Section>
        </div>
      </section>
    </div>
  );
};

export default Terms;

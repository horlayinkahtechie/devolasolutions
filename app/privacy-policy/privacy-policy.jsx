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

const PrivacyPolicy = () => {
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
            <span className="text-slate-900 font-bold">Privacy Policy</span>
          </div>

          <Label text="Legal" />
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.05] mb-6">
            Privacy Policy
          </h1>
          <p className="text-slate-500 text-sm">Last updated: December 2026</p>
        </div>
      </section>

      {/* ══════════════════════════════
          CONTENT
      ══════════════════════════════ */}
      <section className="py-4 px-6 md:px-12 border-t border-slate-100 bg-white">
        <div className="max-w-3xl mx-auto">
          <Section title="1. Who we are">
            <p>
              Devola Solutions (&quot;Devola,&quot; &quot;we,&quot;
              &quot;us,&quot; or &quot;our&quot;) is a web and mobile app
              development agency, CAC Registered in Nigeria (RC 9717931),
              based in Lagos and working remotely with clients in Nigeria,
              the United States, the United Kingdom, Canada, Germany, the
              Netherlands, Spain, and beyond. This policy explains what
              information we collect through{" "}
              <strong className="text-slate-900">
                devolasolutions.com
              </strong>
              , why we collect it, and how it&apos;s handled.
            </p>
          </Section>

          <Section title="2. Information we collect">
            <p>
              <strong className="text-slate-900">Contact form.</strong> When
              you submit the form on our{" "}
              <Link
                href="/contact"
                className="text-slate-900 font-bold hover:text-[#FF5C00]"
              >
                Contact page
              </Link>
              , we collect your name, email address, phone number (optional),
              the service and project type you&apos;re enquiring about, your
              budget range, how you heard about us, and your message. If you
              arrived via an ad or campaign link, we also capture that
              attribution data (such as the campaign source and Google Click
              ID) so we know which marketing is working.
            </p>
            <p>
              <strong className="text-slate-900">
                Book-a-call scheduling.
              </strong>{" "}
              When you book a discovery call through our scheduling widget,
              we collect your name, email address, and the timezone detected
              by your browser, in order to create the booking and send you a
              Google Meet link.
            </p>
            <p>
              <strong className="text-slate-900">Usage &amp; analytics.</strong>{" "}
              Like most websites, we automatically collect standard technical
              data (such as pages visited, device/browser type, and
              approximate location) through analytics tools described in
              Section 4.
            </p>
          </Section>

          <Section title="3. How we use your information">
            <ul className="list-disc pl-5 space-y-2">
              <li>To respond to your enquiry and discuss your project.</li>
              <li>To schedule, confirm, and remind you of a booked call.</li>
              <li>
                To understand which pages, channels, and campaigns bring
                visitors to our site, so we can improve it.
              </li>
              <li>
                To meet legal, accounting, or security obligations where
                required.
              </li>
            </ul>
            <p>
              We do not sell your personal information, and we do not use it
              for anything beyond what&apos;s described in this policy.
            </p>
          </Section>

          <Section title="4. Cookies &amp; analytics">
            <p>
              We use{" "}
              <strong className="text-slate-900">Google Analytics</strong>{" "}
              and{" "}
              <strong className="text-slate-900">
                Google Ads conversion tracking
              </strong>{" "}
              to understand site traffic and measure the performance of our
              ads. These tools may set cookies and collect information about
              your device and browsing behaviour on our site, in line with
              Google&apos;s own privacy practices.
            </p>
            <p>
              Separately, we use your browser&apos;s session storage (not a
              persistent cookie — it&apos;s cleared when you close your
              browser tab) to temporarily remember two things: which
              campaign or ad brought you to our site, so our contact form
              can attach that context to your enquiry, and whether
              you&apos;ve already seen our promotional pop-up, so it
              doesn&apos;t repeat during the same visit. Neither is shared
              with any third party.
            </p>
            <p>
              We do not currently use Meta/Facebook Pixel, Hotjar, Microsoft
              Clarity, or similar behavioural-tracking tools.
            </p>
          </Section>

          <Section title="5. Third parties we share data with">
            <p>
              We rely on a small number of trusted service providers to run
              our site and respond to enquiries. We don&apos;t sell your
              data to anyone — these providers only process it on our
              behalf, to deliver the specific service listed:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-slate-900">Resend</strong> — delivers
                contact-form submissions to our inbox as email. We do not
                store contact-form submissions in a database; the email is
                the only record.
              </li>
              <li>
                <strong className="text-slate-900">Firebase (Google)</strong>{" "}
                — stores call bookings (name, email, timezone, scheduled
                time).
              </li>
              <li>
                <strong className="text-slate-900">
                  Google Meet &amp; Calendar
                </strong>{" "}
                — generates the video-call link and sends calendar invites
                and reminders for booked calls.
              </li>
              <li>
                <strong className="text-slate-900">
                  Google Analytics &amp; Google Ads
                </strong>{" "}
                — as described in Section 4.
              </li>
            </ul>
          </Section>

          <Section title="6. Payments">
            <p>
              devolasolutions.com does not process payments directly — there
              is no checkout on this site. Project payments are arranged and
              collected separately once you&apos;ve agreed a proposal with
              us, under the terms set out in our{" "}
              <Link
                href="/terms"
                className="text-slate-900 font-bold hover:text-[#FF5C00]"
              >
                Terms of Service
              </Link>
              .
            </p>
          </Section>

          <Section title="7. Data retention">
            <p>
              We keep enquiry emails and call-booking records for as long as
              reasonably needed to manage our client relationships and meet
              legal or accounting requirements, after which they&apos;re
              deleted or anonymised. You can ask us to delete your
              information at any time — see Section 9.
            </p>
          </Section>

          <Section title="8. International transfers">
            <p>
              We work with clients across several countries, and the
              third-party services listed in Section 5 may process and
              store information outside Nigeria, including in the United
              States and the European Union. These providers maintain their
              own security and compliance standards for cross-border data
              handling.
            </p>
          </Section>

          <Section title="9. Your rights">
            <p>
              Depending on where you&apos;re located, you may have the right
              to access, correct, or request deletion of your personal
              information, or to object to how we use it. To exercise any of
              these rights, email us at{" "}
              <a
                href="mailto:contact@devolasolutions.com"
                className="text-slate-900 font-bold hover:text-[#FF5C00]"
              >
                contact@devolasolutions.com
              </a>{" "}
              and we&apos;ll respond promptly.
            </p>
          </Section>

          <Section title="10. Children's privacy">
            <p>
              Our site and services are intended for businesses and
              individuals old enough to enter a commercial agreement. We do
              not knowingly collect personal information from children.
            </p>
          </Section>

          <Section title="11. Changes to this policy">
            <p>
              We may update this policy from time to time as our site or
              services change. The &quot;Last updated&quot; date at the top
              of this page reflects the most recent revision. Continued use
              of our site after an update means you accept the revised
              policy.
            </p>
          </Section>

          <Section title="12. Contact us">
            <p>
              Questions about this policy or how we handle your information?
              Reach us at{" "}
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

export default PrivacyPolicy;

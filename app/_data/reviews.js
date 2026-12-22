// Single source of truth for the dedicated /reviews page.
//
// This does NOT touch the text testimonials shown inline on the home page,
// about page, service pages, the ecommerce landing page, or individual case
// studies — those stay exactly as they are. This file only feeds the
// standalone "all reviews" page.
//
// Every entry is a real screenshot — a chat, DM, or payment receipt from an
// actual client — grouped into a "story" per client/project. No typed-up
// quotes: if we don't have the receipts for a client yet, they're not on
// this page yet.
//
// To add a story: save the images under public/reviews/<client-slug>/ and
// add an entry below, images ordered however the story should read.
export const screenshotStories = [
  {
    name: "No Lans",
    role: "Project Manager, Dwelcore",
    href: "/portfolio/dwelcore",
    external: false,
    ongoing: true,
    summary:
      "A home-building platform in the US that reached out after finding our portfolio, asking us to rebuild their WordPress store into a fully custom e-commerce experience. Still an active client today — we're shipping new features and security updates for them as we go.",
    images: [
      {
        src: "/reviews/dwelcore/03-first-contact.jpg",
        alt: "Instagram DM from the client reaching out after seeing our portfolio, asking for help improving their home-building e-commerce platform ahead of launch",
      },
      {
        src: "/reviews/dwelcore/01-proposal-sent.jpg",
        alt: "WhatsApp message sending the Devola Solutions proposal document to the client",
      },
      {
        src: "/reviews/dwelcore/02-first-payment.jpg",
        alt: "Bank transfer receipt for the project's first payment, confirmed over WhatsApp",
      },
      {
        src: "/reviews/dwelcore/04-progress-checkin.jpg",
        alt: "WhatsApp check-in during the build — the client approving progress and already planning the next project together",
      },
      {
        src: "/reviews/dwelcore/05-scope-update.jpg",
        alt: "WhatsApp message confirming the scope and cost for a round of homepage updates",
      },
      {
        src: "/reviews/dwelcore/06-second-payment.jpg",
        alt: "Bank transfer receipt for the project's second payment",
      },
      {
        src: "/reviews/dwelcore/07-final-payment.jpg",
        alt: "Bank transfer receipt for the final payment, with the client's thank-you message",
      },
      {
        src: "/reviews/dwelcore/08-post-launch-fix.jpg",
        alt: "Post-launch WhatsApp message once Google Ads traffic started, requesting a live pricing fix",
      },
      {
        src: "/reviews/dwelcore/09-qa-feedback.jpg",
        alt: "Detailed QA feedback from the client confirming tracking is working and listing the next round of fixes",
      },
    ],
  },
  {
    name: "Olusanya Rofiat",
    role: "Founder, That Local Girl",
    href: "/portfolio/that-local-girl",
    external: false,
    ongoing: true,
    summary:
      "A Canada-based grocery brand that needed a website and a mobile app so she could manage her store and let customers order online. Still an active client — we're taking the app through Google Play's closed testing now ahead of a full public launch.",
    images: [
      {
        src: "/reviews/that-local-girl/01-building-the-site.jpg",
        alt: "WhatsApp conversation about build progress, confirming the thatlocalgirl.com website deployment",
      },
      {
        src: "/reviews/that-local-girl/02-app-payment.jpg",
        alt: "WhatsApp conversation arranging payment for the mobile app build, with the client thanking the team once it was done",
      },
      {
        src: "/reviews/that-local-girl/03-pos-and-fixes.jpg",
        alt: "WhatsApp conversation confirming a device-compatibility fix for the app and a product listing check on the website",
      },
      {
        src: "/reviews/that-local-girl/04-play-store-testing.jpg",
        alt: "WhatsApp message preparing for Google Play's closed testing phase ahead of submitting the app for production review",
      },
    ],
  },
  {
    name: "Lukman",
    role: "Founder, Campfleet",
    href: "/portfolio/campfleet",
    external: false,
    ongoing: true,
    summary:
      "A campus social app that reached out to us on X with a full MVP spec — campus feed, department groups, student gigs, a planner, and an admin dashboard — for both the Google Play Store and Apple App Store. Still an active client as the app moves through Google Play's closed testing.",
    images: [
      {
        src: "/reviews/campfleet/01-first-contact.jpg",
        alt: "First message on X, outlining the Campfleet MVP spec and asking whether we build mobile apps",
      },
      {
        src: "/reviews/campfleet/02-scope-and-timeline.jpg",
        alt: "A shared technical spec document and an early build preview, with a timeline estimate for the features requested",
      },
      {
        src: "/reviews/campfleet/03-progress-checkin.jpg",
        alt: "The client reviewing a build preview from a lecture hall and approving the direction: \"This is exactly thing we want\"",
      },
      {
        src: "/reviews/campfleet/04-payment-progress.jpg",
        alt: "A later check-in ahead of the Android app's closed testing submission, with the client thanking the team for the progress so far",
      },
    ],
  },
  {
    name: "IndiaAfricaCooperative",
    role: "Country Council Coordinator, Sierra Leone",
    ongoing: false,
    summary:
      "An organization we built a site for, coordinating across country councils in Africa. The team's own coordinator asked for it to go live so it could be shared with others — and followed up with the kind of feedback we like to see.",
    images: [
      {
        src: "/reviews/india-africa-cooperative/01-positive-feedback.jpg",
        alt: "WhatsApp message from the organization's Sierra Leone country council coordinator, asking for the site to go live and thanking the team for the work",
      },
      {
        src: "/reviews/india-africa-cooperative/02-more-positive-feedback.jpg",
        alt: "WhatsApp message from the client confirming the updates are complete and praising the work, calling it a marvelous job",
      },
    ],
  },
  {
    name: "ByReem",
    role: "Online Beauty & Accessories Store",
    ongoing: true,
    summary:
      "A beauty and accessories brand building out their online store with us. We're finalizing product categories and licensing details as development continues toward launch, with payments confirmed along the way.",
    images: [
      {
        src: "/reviews/byreem/01-development-update.jpg",
        alt: "WhatsApp conversation with the ByReem team confirming product categories, a development update, and a completed payment",
      },
    ],
  },
  {
    name: "Aznar Prime Estates",
    role: "Real Estate Company",
    ongoing: false,
    summary:
      "A real estate company we built a website for. The client came back after launch with glowing feedback on the design and a couple of small follow-up requests.",
    images: [
      {
        src: "/reviews/aznar-prime-estates/01-feedback.jpg",
        alt: "WhatsApp message from the client praising the finished website and asking for a few follow-up assets",
      },
    ],
  },
  {
    name: "GTA Hotels",
    role: "Hotel Group, Lagos",
    href: "/portfolio/gta-hotels",
    external: false,
    ongoing: true,
    summary:
      "The team behind GTA Hotels' booking and restaurant management platform — this is the project's internal team channel, where we roll out new features and fixes together. Still an active engagement as we keep shipping updates.",
    images: [
      {
        src: "/reviews/gta-hotels/01-changelog-update.jpg",
        alt: "A detailed changelog message listing new admin and booking features just pushed live, with more updates planned next",
      },
      {
        src: "/reviews/gta-hotels/02-team-reactions.jpg",
        alt: "The GTA Hotels team reacting positively to the update and following up with another reminder for the team",
      },
      {
        src: "/reviews/gta-hotels/03-restaurant-photo-fix.jpg",
        alt: "The team flagging a restaurant photo that needed swapping, with the fix confirmed and completed",
      },
      {
        src: "/reviews/gta-hotels/04-admin-feedback.jpg",
        alt: "The team praising the admin dashboard as nice and functional after reviewing the booking back end",
      },
    ],
  },
];

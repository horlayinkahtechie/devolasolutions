import Link from "next/link";
import ScreenshotGallery from "./ScreenshotGallery";
import { screenshotStories } from "../_data/reviews";

const initialsOf = (name) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

// The 3 clients with a real case study behind them — the pool every page
// other than the home page shuffles 2 from. IndiaAfricaCooperative has no
// case study yet, so it's left out of the rotation.
const FEATURABLE_HREFS = [
  "/portfolio/dwelcore",
  "/portfolio/that-local-girl",
  "/portfolio/campfleet",
];

const shuffle = (arr) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const pickStories = (fixedHrefs) => {
  if (fixedHrefs?.length) {
    return fixedHrefs
      .map((href) => screenshotStories.find((s) => s.href === href))
      .filter(Boolean);
  }
  const pool = screenshotStories.filter((s) => FEATURABLE_HREFS.includes(s.href));
  return shuffle(pool).slice(0, 2);
};

const StoryBlock = ({ story }) => (
  <div>
    <div className="flex items-center gap-3 flex-wrap mb-6">
      <div className="w-11 h-11 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-sm font-black shrink-0">
        {initialsOf(story.name)}
      </div>
      <div>
        <div className="text-base font-bold text-slate-900">{story.name}</div>
        <div className="text-xs text-slate-500 mt-0.5">{story.role}</div>
      </div>
      {story.ongoing && (
        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Ongoing Partner
        </span>
      )}
    </div>

    <ScreenshotGallery images={story.images} />
  </div>
);

// Pass fixedHrefs (an array of portfolio hrefs) to always show specific
// stories (the home page locks in Dwelcore + Campfleet); omit it anywhere
// else to get 2 random picks from the pool above, re-rolled on every render.
const ClientStoryShowcase = ({ fixedHrefs }) => {
  const stories = pickStories(fixedHrefs);
  if (stories.length === 0) return null;

  return (
    <section className="py-24 px-5 md:px-10 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-12 border-b border-slate-200 gap-8">
          <div>
            <div className="inline-flex items-center gap-2.5 mb-5">
              <span className="w-6 h-0.5 bg-[#FF5C00] rounded-full" />
              <span className="text-[#FF5C00] text-[11px] font-bold uppercase tracking-widest">
                Straight From Clients
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.05]">
              Real Chats.
              <br />
              Real Receipts.
            </h2>
          </div>
          <p className="text-slate-500 leading-relaxed max-w-sm text-sm md:text-base">
            No typed-up quotes — these are the actual conversations with
            clients we&apos;re still working with today. Tap a screenshot to
            read it full-size.
          </p>
        </div>

        <div className="space-y-16">
          {stories.map((story) => (
            <div
              key={story.name}
              className="pb-16 border-b border-slate-100 last:border-b-0 last:pb-0"
            >
              <StoryBlock story={story} />
            </div>
          ))}
        </div>

        <div className="mt-12 pt-10 border-t border-slate-100 flex justify-center">
          <Link
            href="/reviews"
            className="inline-flex items-center gap-2 bg-slate-900 text-white font-bold text-sm px-6 py-3 rounded-full hover:bg-[#FF5C00] transition-colors duration-300"
          >
            See More Reviews
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ClientStoryShowcase;

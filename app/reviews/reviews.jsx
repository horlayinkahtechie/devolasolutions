import Link from "next/link";
import FinalCTA from "../_components/FinalCTA";
import ScreenshotGallery from "../_components/ScreenshotGallery";
import { screenshotStories } from "../_data/reviews";

const Label = ({ text }) => (
  <div className="inline-flex items-center gap-2.5 mb-5">
    <span className="w-6 h-0.5 bg-[#FF5C00] inline-block rounded-full" />
    <span className="text-[#FF5C00] text-xs font-bold uppercase tracking-widest">
      {text}
    </span>
  </div>
);

const initialsOf = (name) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const StoryCard = ({ story }) => (
  <div className="py-12 border-t border-slate-100 first:border-t-0 first:pt-0">
    <div className="flex items-start justify-between gap-4 flex-wrap mb-5">
      <div className="flex items-center gap-3 flex-wrap">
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
      {story.href && (
        <Link
          href={story.href}
          target={story.external ? "_blank" : undefined}
          rel={story.external ? "noopener noreferrer" : undefined}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF5C00] hover:gap-2.5 transition-all duration-200 shrink-0"
        >
          {story.external ? "Visit site ↗" : "View case study →"}
        </Link>
      )}
    </div>

    {story.summary && (
      <p className="text-sm text-slate-500 leading-relaxed max-w-2xl mb-7">
        {story.summary}
      </p>
    )}

    <ScreenshotGallery images={story.images} />
  </div>
);

const Reviews = () => {
  return (
    <div className="bg-[#fafafa]">
      {/* ══════════════════════════════
          HERO
      ══════════════════════════════ */}
      <section className="relative overflow-hidden px-6 md:px-12 pt-36 pb-16">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-orange-100 rounded-full blur-[140px] opacity-60 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-slate-500 font-medium mb-10">
            <Link href="/" className="hover:text-[#FF5C00] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-900 font-bold">Reviews</span>
          </div>

          <Label text="Client Reviews" />
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 leading-[1.0] mb-6 max-w-3xl">
            Real Clients.
            <br />
            <span className="text-[#FF5C00]">Real Receipts.</span>
          </h1>
          <p className="text-lg text-slate-500 leading-relaxed max-w-xl">
            No typed-up quotes — every story on this page is the actual chat,
            DM, or payment receipt from a real client. Tap any screenshot to
            read it full-size.
          </p>
        </div>
      </section>

      {/* ══════════════════════════════
          SCREENSHOT STORIES
      ══════════════════════════════ */}
      <section className="py-4 px-6 md:px-12 border-t border-slate-100 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="pt-12 mb-2">
            <Label text="Straight From Clients" />
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 leading-[1.05]">
              In Their Own Words.
            </h2>
          </div>

          {screenshotStories.length > 0 ? (
            <div>
              {screenshotStories.map((story) => (
                <StoryCard key={story.name} story={story} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500 py-12">
              More client stories are on their way — check back soon.
            </p>
          )}
        </div>
      </section>

      <FinalCTA hideReviewsCTA />
    </div>
  );
};

export default Reviews;

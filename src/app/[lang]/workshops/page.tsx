import { assertLocale } from "@/i18n/server";
import { buildMetadata } from "@/lib/seo";

const DESTINATIONS = [
  {
    number: "01",
    title: "Pre-Marriage Guidance",
    description: "Thoughtful conversations to help couples prepare for a life built together.",
    left: "19%",
    top: "38%",
    popup: "above",
    marker: "bg-violet text-mist",
  },
  {
    number: "02",
    title: "Communication",
    description: "Gentle ways to listen deeply, share openly, and feel heard.",
    left: "42%",
    top: "70%",
    popup: "above",
    marker: "bg-[#D9688D] text-white",
  },
  {
    number: "03",
    title: "Understanding Relationships",
    description: "Explore the needs, patterns, and little moments that shape connection.",
    left: "66%",
    top: "34%",
    popup: "below",
    marker: "bg-[#568B68] text-white",
  },
  {
    number: "04",
    title: "Family Bonding",
    description: "Create more space for trust, care, and understanding across generations.",
    left: "83%",
    top: "69%",
    popup: "above",
    marker: "bg-[#D39A35] text-ink",
  },
  {
    number: "05",
    title: "Personal Growth",
    description: "Get to know yourself and grow into the relationships you want to build.",
    left: "48%",
    top: "17%",
    popup: "below",
    marker: "bg-[#8A5AAD] text-white",
  },
] as const;

function WorkshopMap() {
  return (
    <div className="workshop-map relative isolate aspect-[1/1] overflow-hidden rounded-[28px] border border-violet/10 bg-lilac shadow-[0_24px_70px_rgba(36,19,47,0.12)] sm:aspect-[1.5/1] sm:rounded-[36px] lg:aspect-[1.65/1]">
      <svg
        viewBox="0 0 1000 620"
        preserveAspectRatio="none"
        role="img"
        aria-label="Illustrated map with winding paths, gardens, small buildings, and workshop destinations"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <pattern id="map-dots" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="#7444A3" opacity=".14" />
          </pattern>
        </defs>
        <rect width="1000" height="620" fill="#E8D8F7" />
        <rect width="1000" height="620" fill="url(#map-dots)" />

        <path d="M0 94C110 30 180 72 264 116s158 48 260 2 155-73 257-32 146 38 219-6v154c-107 47-180 17-275-17s-150-23-240 16-179 45-280-4S74 184 0 225Z" fill="#F48CB4" opacity=".5" />
        <path d="M0 442c87-43 162-37 241 6s165 64 253 26 157-94 256-59 160 60 250 4v201H0Z" fill="#A8D4B0" opacity=".72" />
        <path d="M37 568c52-72 104-78 167-27s114 60 165 27 72-40 114-11 71 50 129 28 75-72 132-59 104 48 185 19v75H37Z" fill="#F3D476" opacity=".65" />
        <path d="M-20 305c112-105 198 30 303-7s160-140 263-87 134 190 265 134 146-102 221-70" fill="none" stroke="#8BCFC5" strokeWidth="40" strokeLinecap="round" opacity=".9" />
        <path d="M-20 305c112-105 198 30 303-7s160-140 263-87 134 190 265 134 146-102 221-70" fill="none" stroke="#D9F1E9" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 13" />
        <path d="M35 273c55-33 99-26 145 2m388-62c39-16 78-14 112 8m132 86c41-24 89-30 128-17" fill="none" stroke="#FBF8FE" strokeWidth="5" strokeLinecap="round" opacity=".72" />

        <path d="M-30 505c121-92 173-154 295-157s124 125 253 105 102-183 228-200 153 89 288 1" fill="none" stroke="#FBF8FE" strokeWidth="42" strokeLinecap="round" />
        <path className="map-route-flow" d="M-30 505c121-92 173-154 295-157s124 125 253 105 102-183 228-200 153 89 288 1" fill="none" stroke="#D9985B" strokeWidth="4" strokeLinecap="round" strokeDasharray="10 13" />
        <path d="M172 348c-19-99 35-149 105-167s102 4 131-79" fill="none" stroke="#FBF8FE" strokeWidth="34" strokeLinecap="round" />
        <path className="map-route-flow map-route-flow-slow" d="M172 348c-19-99 35-149 105-167s102 4 131-79" fill="none" stroke="#D9985B" strokeWidth="4" strokeLinecap="round" strokeDasharray="10 13" />
        <path d="M520 453c44 82 122 90 181 62s92-66 182-47" fill="none" stroke="#FBF8FE" strokeWidth="34" strokeLinecap="round" />
        <path className="map-route-flow" d="M520 453c44 82 122 90 181 62s92-66 182-47" fill="none" stroke="#D9985B" strokeWidth="4" strokeLinecap="round" strokeDasharray="10 13" />

        <g aria-hidden="true">
          <g transform="translate(95 112)">
            <rect x="0" y="24" width="73" height="57" rx="8" fill="#FBF8FE" />
            <path d="m-7 29 43-34 46 34" fill="#F2709C" stroke="#5B2A86" strokeWidth="4" strokeLinejoin="round" />
            <rect x="29" y="48" width="16" height="33" rx="8" fill="#E7B85B" />
            <rect x="9" y="40" width="13" height="13" rx="4" fill="#9DD8C6" />
            <rect x="52" y="40" width="13" height="13" rx="4" fill="#9DD8C6" />
            <path d="M16 19v-12h14v1" fill="none" stroke="#5B2A86" strokeWidth="4" strokeLinecap="round" />
          </g>
          <g transform="translate(812 91)">
            <rect x="0" y="27" width="90" height="65" rx="9" fill="#FBF8FE" />
            <path d="m-8 32 52-41 54 41" fill="#E7B85B" stroke="#5B2A86" strokeWidth="4" strokeLinejoin="round" />
            <rect x="37" y="53" width="18" height="39" rx="9" fill="#F48CB4" />
            <rect x="12" y="42" width="15" height="15" rx="5" fill="#9DD8C6" />
            <rect x="63" y="42" width="15" height="15" rx="5" fill="#9DD8C6" />
            <path d="M34 14h21V2H34z" fill="#F2709C" />
          </g>
          <g transform="translate(720 454)">
            <path d="M0 42V23c0-23 20-41 44-41s44 18 44 41v19" fill="#FBF8FE" stroke="#5B2A86" strokeWidth="5" />
            <path d="M-9 43h106" stroke="#5B2A86" strokeWidth="7" strokeLinecap="round" />
            <path d="M11 45v22m65-22v22" stroke="#7444A3" strokeWidth="5" />
            <path d="M12 14c19 10 43 10 64 0" fill="none" stroke="#F2709C" strokeWidth="4" />
          </g>
          <g transform="translate(474 84)">
            <path d="M0 28c0-19 15-34 34-34s34 15 34 34" fill="#FBF8FE" stroke="#5B2A86" strokeWidth="4" />
            <path d="M-5 29h78M5 31v41m58-41v41M-4 72h77" stroke="#5B2A86" strokeWidth="4" strokeLinecap="round" />
            <path d="M0 29c16 9 44 9 68 0" fill="none" stroke="#F2709C" strokeWidth="4" />
          </g>

          <g fill="#568B68">
            <path d="M66 242h9v39h-9zM53 236c0-12 8-20 17-20s17 8 17 20c0 11-8 18-17 18s-17-7-17-18Z" />
            <path d="M224 485h8v35h-8zM210 480c0-10 7-17 18-17s18 7 18 17-7 17-18 17-18-7-18-17Z" />
            <path d="M355 316h9v42h-9zM340 309c0-12 8-20 19-20s19 8 19 20-8 19-19 19-19-7-19-19Z" />
            <path d="M605 180h9v40h-9zM591 174c0-11 8-19 18-19s18 8 18 19-8 18-18 18-18-7-18-18Z" />
            <path d="M925 350h9v40h-9zM911 344c0-11 8-19 18-19s18 8 18 19-8 18-18 18-18-7-18-18Z" />
            <path d="M880 506h9v39h-9zM867 500c0-11 7-18 17-18s18 7 18 18-8 18-18 18-17-7-17-18Z" />
            <path d="M319 89h8v35h-8zM306 83c0-10 7-17 17-17s17 7 17 17-7 16-17 16-17-6-17-16Z" />
          </g>
          <g fill="#F2C66D">
            <circle cx="71" cy="231" r="8" /><circle cx="228" cy="477" r="8" />
            <circle cx="360" cy="301" r="8" /><circle cx="609" cy="168" r="8" />
            <circle cx="929" cy="338" r="8" /><circle cx="884" cy="494" r="8" />
            <circle cx="323" cy="77" r="8" />
          </g>

          <g transform="translate(292 456)">
            <path d="M0 12h72M11 0v24m50-24v24" stroke="#7444A3" strokeWidth="5" strokeLinecap="round" />
            <path d="M6 4h60M6 20h60" stroke="#FBF8FE" strokeWidth="3" />
          </g>
          <g fill="#E96F9A">
            <path d="M189 139c0-6 10-14 10-14s10 8 10 14a10 10 0 1 1-20 0Z" />
            <path d="M684 503c0-6 10-14 10-14s10 8 10 14a10 10 0 1 1-20 0Z" />
            <path d="M937 199c0-6 10-14 10-14s10 8 10 14a10 10 0 1 1-20 0Z" />
          </g>
          <g fill="#FBF8FE">
            <circle cx="397" cy="395" r="4" /><circle cx="406" cy="387" r="4" /><circle cx="415" cy="395" r="4" /><circle cx="406" cy="403" r="4" />
            <circle cx="770" cy="261" r="4" /><circle cx="779" cy="253" r="4" /><circle cx="788" cy="261" r="4" /><circle cx="779" cy="269" r="4" />
          </g>
        </g>
      </svg>

      <div className="pointer-events-none absolute left-4 top-4 z-10 rounded-full border border-white/60 bg-mist/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-violet shadow-sm sm:left-6 sm:top-6 sm:px-4 sm:text-xs">
        A map of ideas, not places
      </div>

      {DESTINATIONS.map((destination) => (
        <details
          key={destination.number}
          className={`map-marker map-marker-${destination.number} absolute z-20`}
          style={{ left: destination.left, top: destination.top }}
        >
          <summary
            aria-label={`Preview ${destination.title} workshop theme`}
            className={`group relative grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer list-none place-items-center rounded-full border-[3px] border-mist ${destination.marker} text-sm font-bold shadow-[0_5px_16px_rgba(36,19,47,0.28)] transition duration-300 hover:scale-125 hover:bg-rose hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose [&::-webkit-details-marker]:hidden`}
          >
            <span className="absolute inset-0 -z-10 rounded-full bg-rose/65 animate-ping" />
            {destination.number}
          </summary>
          <div
            className={`map-popover absolute left-1/2 z-30 w-[220px] rounded-[20px] border border-violet/10 bg-mist p-4 text-ink shadow-[0_16px_40px_rgba(36,19,47,0.2)] ${
              destination.popup === "above" ? "bottom-full mb-3" : "top-full mt-3"
            }`}
          >
            <span className="inline-flex rounded-full bg-rose/25 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-violet">
              Coming soon
            </span>
            <h3 className="mt-2 font-display text-base font-bold leading-5">{destination.title}</h3>
            <p className="mt-1.5 text-xs leading-[18px] text-ink/70">{destination.description}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

export async function generateMetadata({ params }: PageProps<"/[lang]/workshops">) {
  const lang = assertLocale((await params).lang);
  return buildMetadata({
    title: "Upcoming workshops",
    description: "Explore future Divine Companion workshop themes, from communication and family bonding to personal growth.",
    path: `/${lang}/workshops`,
  });
}

export default async function WorkshopsPage({ params }: PageProps<"/[lang]/workshops">) {
  assertLocale((await params).lang);

  return (
    <main className="overflow-hidden bg-mist pb-20 sm:pb-28">
      <section className="relative isolate overflow-hidden bg-violet text-mist">
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border-[40px] border-violet-light/50 sm:-right-8 sm:-top-52 sm:h-[520px] sm:w-[520px]" />
        <div className="shell relative py-14 sm:py-20">
          <p data-reveal className="inline-flex rounded-full border border-mist/20 bg-mist/10 px-4 py-1.5 text-sm font-semibold text-petal">
            Little gatherings · Big conversations
          </p>
          <h1 data-reveal className="mt-5 max-w-3xl font-display text-[clamp(1.5625rem,10vw,2.625rem)] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-[68px]">
            A little more <span className="text-rose">together</span> is on its way.
          </h1>
          <p data-reveal className="mt-5 max-w-2xl text-lg leading-7 text-mist/80 sm:text-xl sm:leading-8">
            Imagine a welcoming space to learn, share, and grow. Explore the workshop themes we’re dreaming up—each marker is a conversation waiting to happen.
          </p>
        </div>
      </section>

      <section aria-labelledby="map-title" className="shell pt-12 sm:pt-16">
        <div className="mb-7 flex flex-col gap-3 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p data-reveal className="text-sm font-bold uppercase tracking-[0.16em] text-violet">The idea garden</p>
            <h2 data-reveal id="map-title" className="mt-2 font-display text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl">
              Pick a path. Find a conversation.
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-sm leading-5 text-ink/65">
            Hover, focus, or tap a glowing marker to discover a future workshop theme.
          </p>
        </div>

        <WorkshopMap />
        <p className="mt-4 text-center text-xs leading-5 text-ink/55">
          These are ideas for future workshops, not confirmed venues or event schedules.
        </p>
      </section>

      <section className="shell mt-12 sm:mt-16">
        <div data-reveal className="rounded-[28px] bg-blush px-6 py-7 text-center sm:px-10 sm:py-9">
          <p className="font-display text-xl font-semibold text-ink sm:text-2xl">
            Wherever the path leads, there’s room to grow together.
          </p>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-ink/70 sm:text-base">
            We’re shaping thoughtful, welcoming experiences for individuals, couples, and families.{" "}
            <span className="mt-2 inline-block max-w-full whitespace-normal rounded-full border border-violet/10 bg-white/70 px-4 py-1.5 text-center font-semibold text-violet shadow-sm">
              More details will find their way here when they’re ready.
            </span>
          </p>
        </div>
      </section>
    </main>
  );
}

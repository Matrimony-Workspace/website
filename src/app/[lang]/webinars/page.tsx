import { SmoothLink } from "@/components/motion/SmoothLink";
import { Bloom, Petal, Sparkle } from "@/components/illustrations/Shapes";
import { assertLocale } from "@/i18n/server";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/webinars">) {
  const lang = assertLocale((await params).lang);
  return buildMetadata({
    title: "Relationship webinars",
    description: "Divine Companion webinars are coming soon. Discover the relationship, communication, and personal growth themes we hope to explore.",
    path: `/${lang}/webinars`,
  });
}

export default async function WebinarsPage({ params }: PageProps<"/[lang]/webinars">) {
  assertLocale((await params).lang);

  return (
    <main className="overflow-hidden bg-mist pb-20 sm:pb-28">
      <section className="relative isolate overflow-hidden bg-violet text-mist">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <Bloom float={75} className="absolute -right-36 -top-44 w-[430px] text-violet-light/70 sm:right-[5%] sm:-top-64 sm:w-[600px]" />
          <Petal float={50} className="absolute -bottom-28 left-[40%] w-28 rotate-[55deg] text-violet-light/55" />
          <Sparkle float={25} className="absolute left-[12%] top-[20%] w-6 text-rose" />
          <Sparkle float={35} className="absolute bottom-[22%] right-[9%] w-4 text-petal" />
        </div>

        <div className="shell relative grid min-h-[440px] items-center gap-8 py-14 sm:min-h-[500px] sm:py-20 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div className="max-w-3xl min-w-0">
            <p data-reveal className="inline-flex items-center gap-2 rounded-full border border-mist/20 bg-mist/10 px-4 py-1.5 text-sm font-bold text-petal">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose" />
              </span>
              Webinars · Coming soon
            </p>
            <h1 data-reveal className="mt-6 font-display text-[clamp(1.5625rem,10vw,2.625rem)] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-[68px]">
              Big feelings. <span className="text-rose">Good conversations.</span>
            </h1>
            <p data-reveal className="mt-5 max-w-2xl text-lg leading-7 text-mist/80 sm:text-xl sm:leading-8">
              We’re dreaming up warm, thoughtful online sessions about love, communication, and the relationships that shape us—so you can learn, reflect, and feel understood, wherever you are.
            </p>
            <div data-reveal className="mt-8 min-w-0">
              <a href="#webinar-themes" className="btn max-w-full whitespace-normal px-5 text-center leading-6 bg-rose text-ink">
                Take a peek at what’s ahead <span aria-hidden>↓</span>
              </a>
            </div>
            <p data-reveal className="mt-5 text-sm font-medium text-mist/60">
              Still in the making. We’ll share updates here when the time is right.
            </p>
          </div>

          <div data-reveal className="webinar-preview-float group/session relative mx-auto w-full min-w-0 max-w-[370px] px-1 py-8 sm:px-0">
            <div className="relative rounded-[30px] border-4 border-white/80 bg-mist p-2 text-ink shadow-[0_26px_70px_rgba(16,6,28,0.38)] transition duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-2 hover:rotate-[1deg] hover:shadow-[0_36px_80px_rgba(16,6,28,0.48)] sm:p-3">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-2 py-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-violet text-rose">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden>
                      <path d="M4 5.5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-5l-4 3v-3H4a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2Z" />
                      <path d="M17 9h3a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-1v2l-3-2h-3a2 2 0 0 1-2-2" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-violet/55">Divine Companion</p>
                    <p className="font-display text-sm font-bold leading-4">Webinar room</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-rose/25 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.1em] text-violet">Preview</span>
              </div>

              <div className="relative isolate min-h-[245px] overflow-hidden rounded-[22px] bg-violet px-3 py-5 text-mist sm:px-6">
                <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                  <div className="absolute -right-14 -top-20 h-56 w-56 rounded-full bg-violet-light/70" />
                  <div className="absolute -bottom-28 -left-20 h-56 w-72 rotate-[-18deg] rounded-[50%] bg-rose/90 transition-transform duration-700 group-hover/session:translate-x-8" />
                  <svg viewBox="0 0 360 120" className="absolute bottom-6 left-0 w-full opacity-75" preserveAspectRatio="none">
                    <path className="webinar-stage-wave" d="M-20 72C30 72 30 28 70 28s35 64 75 64 38-54 75-54 34 44 66 44 42-38 94-38" fill="none" stroke="#FBF8FE" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 10" />
                  </svg>
                </div>

                <div className="relative flex flex-wrap items-center justify-between gap-x-2 gap-y-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-mist/15 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.13em] text-mist">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose" />
                    A little preview
                  </span>
                  <span className="text-[10px] font-semibold text-mist/65">Listen · Learn · Reflect</span>
                </div>

                <h2 className="relative mt-7 max-w-[13ch] font-display text-[clamp(0.9375rem,5.5vw,1.75rem)] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-[32px]">
                  Real life.<br />
                  <span className="text-rose">Real conversations.</span>
                </h2>
                <p className="relative mt-3 max-w-[28ch] text-xs leading-[18px] text-mist/75">
                  Thoughtful ideas for the relationships that matter most.
                </p>

                <div className="relative mt-6 flex h-8 items-end gap-1 max-sm:h-auto max-sm:flex-wrap max-sm:gap-y-2" aria-hidden>
                  {[12, 21, 14, 28, 17, 25, 11, 20, 30, 15, 23, 12, 27, 16, 22, 10, 18].map((height, index) => (
                    <span
                      key={index}
                      className="webinar-wavebar w-1 rounded-full bg-petal"
                      style={{ height, animationDelay: `${index * 65}ms` }}
                    />
                  ))}
                  <span className="ml-2 self-center text-[10px] font-semibold text-mist/70 max-sm:ml-0 max-sm:w-full max-sm:self-auto">A conversation is taking shape</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 px-2 pb-1 pt-3">
                <span className="rounded-full bg-lilac px-3 py-1 text-[10px] font-bold text-violet">Love & connection</span>
                <span className="rounded-full bg-blush px-3 py-1 text-[10px] font-bold text-ink">Family & growth</span>
              </div>
            </div>
            <span className="absolute -right-1 top-4 rotate-3 rounded-full bg-rose px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-ink shadow-lg transition-transform duration-500 group-hover/session:rotate-0 group-hover/session:translate-y-1">
              Coming soon
            </span>
          </div>
        </div>
      </section>

      <section id="webinar-themes" aria-labelledby="themes-title" className="shell relative pt-16 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <p data-reveal className="text-sm font-bold uppercase tracking-[0.16em] text-violet">Ideas worth sharing</p>
          <h2 data-reveal id="themes-title" className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-5xl">
            Every closer connection starts somewhere.
          </h2>
        </div>

        <div className="mx-auto mt-8 max-w-4xl text-center sm:mt-10">
          <p data-reveal className="font-display text-[clamp(1rem,5.3vw,1.5rem)] font-medium leading-relaxed tracking-[-0.02em] text-ink/75 sm:text-2xl sm:leading-[1.8]">
            It can begin with <span className="inline-block rounded-full bg-lilac px-3 py-0.5 text-violet transition-transform duration-300 hover:-translate-y-1">understanding yourself,</span>
            grow through <span className="inline-block rounded-full bg-blush px-3 py-0.5 text-ink transition-transform duration-300 hover:-translate-y-1">honest conversations,</span>
            find its rhythm in <span className="inline-block rounded-full bg-[#E4F0E7] px-3 py-0.5 text-[#356B4B] transition-transform duration-300 hover:-translate-y-1">listening with care,</span>
            and bloom when we make room for one another to grow.
          </p>
        </div>
      </section>

      <section className="shell mt-16 sm:mt-24">
        <div data-reveal className="relative overflow-hidden rounded-[32px] bg-lilac px-6 py-10 sm:px-12 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <Bloom className="pointer-events-none absolute -right-20 -top-24 w-[300px] text-orchid/70" />
          <div className="relative max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-violet">Until then</p>
            <h2 className="mt-3 font-display text-[clamp(1.25rem,7vw,1.875rem)] font-semibold leading-tight tracking-[-0.03em] sm:text-4xl">
              Keep the conversation going.
            </h2>
            <p className="mt-3 max-w-xl text-base leading-6 text-ink/70">
              If something’s on your mind, explore our free first counselling conversation.
            </p>
          </div>
          <div className="relative mt-7 min-w-0 lg:mt-0 lg:shrink-0">
            <SmoothLink href="/free-consultation" className="btn max-w-full whitespace-normal text-center bg-violet text-mist">
              Explore free consultation <span aria-hidden>→</span>
            </SmoothLink>
          </div>
        </div>
        <p className="mt-5 text-center text-xs leading-5 text-ink/50">
          Webinar themes are ideas in development. There are no confirmed sessions, dates, or registrations yet.
        </p>
      </section>
    </main>
  );
}

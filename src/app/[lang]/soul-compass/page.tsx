import { SmoothLink } from "@/components/motion/SmoothLink";
import { Bloom, Petal, Sparkle } from "@/components/illustrations/Shapes";
import { assertLocale, getContent } from "@/i18n/server";
import { buildMetadata } from "@/lib/seo";

const FAQS = [
  {
    question: "What is the Soul Compass quiz?",
    answer:
      "It’s a guided personality quiz designed to help you reflect on your character, values, and love language in clear, everyday words.",
  },
  {
    question: "Who is it for?",
    answer:
      "It’s for anyone who wants to understand themselves better and get clearer about what they value in a relationship.",
  },
  {
    question: "How will it help me?",
    answer:
      "Your reflections can help you recognise what matters to you, communicate your needs, and think about the kind of connection that feels right.",
  },
  {
    question: "When will it be available?",
    answer:
      "The quiz is still in development. We’ll share an update here when it’s ready; there isn’t a confirmed launch date yet.",
  },
];

const BENEFITS = [
  {
    number: "01",
    title: "Know what matters to you",
    description: "Reflect on your values, personality, and the way you connect.",
  },
  {
    number: "02",
    title: "Find words for your needs",
    description: "Build a clearer picture of what helps you feel seen and understood.",
  },
  {
    number: "03",
    title: "Choose connection with care",
    description: "Use self-understanding as a thoughtful starting point for relationships.",
  },
];

export async function generateMetadata({ params }: PageProps<"/[lang]/soul-compass">) {
  const lang = assertLocale((await params).lang);
  return buildMetadata({
    title: "Soul Compass personality quiz",
    description: "The Soul Compass personality quiz is coming soon. Discover how it can help you understand your values, character, and love language.",
    path: `/${lang}/soul-compass`,
  });
}

export default async function SoulCompassPage({ params }: PageProps<"/[lang]/soul-compass">) {
  const lang = assertLocale((await params).lang);
  const { quizBanner } = getContent(lang);

  return (
    <main className="overflow-hidden bg-mist pb-20 sm:pb-28">
      <section className="relative isolate overflow-hidden bg-violet text-mist">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <Bloom float={75} className="absolute -right-36 -top-32 w-[390px] text-violet-light/70 sm:right-[4%] sm:-top-48 sm:w-[540px]" />
          <Petal float={45} className="absolute -bottom-16 left-[36%] w-20 rotate-[65deg] text-violet-light/70 sm:left-[46%] sm:w-28" />
          <Sparkle float={25} className="absolute left-[8%] top-[20%] w-5 text-rose sm:left-[12%] sm:w-7" />
          <Sparkle float={30} className="absolute bottom-[18%] right-[8%] w-4 text-petal" />
        </div>

        <div className="shell relative grid min-h-[440px] items-center gap-10 py-14 sm:min-h-[500px] sm:py-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div className="max-w-3xl">
            <p data-reveal className="inline-flex items-center gap-2 rounded-full border border-mist/20 bg-mist/10 px-4 py-2 text-sm font-bold text-petal">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose" />
              </span>
              {quizBanner.badge} · Coming soon
            </p>
            <h1 data-reveal className="mt-6 font-display text-[42px] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-[68px]">
              Know yourself. Find your <span className="text-rose">north.</span>
            </h1>
            <p data-reveal className="mt-5 max-w-xl text-lg leading-7 text-mist/80 sm:text-xl sm:leading-8">
              {quizBanner.body}
            </p>
            <div data-reveal className="mt-7 flex flex-wrap gap-2">
              {quizBanner.chips.map((chip) => (
                <span key={chip} className="rounded-full border border-mist/20 bg-mist/10 px-3.5 py-1.5 text-sm font-semibold text-mist/90">
                  {chip}
                </span>
              ))}
            </div>
            <p data-reveal className="mt-6 text-sm font-medium text-mist/60">
              We’re putting the finishing touches on it. No launch date just yet.
            </p>
          </div>

          <div data-reveal className="quiz-compass-container group/compass relative mx-auto aspect-square w-full max-w-[340px] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] hover:scale-[1.04]">
            <div aria-hidden className="absolute inset-[8%] rounded-full border border-mist/15 transition-transform duration-700 group-hover/compass:rotate-12 group-hover/compass:scale-105" />
            <div aria-hidden className="compass-orbit absolute inset-[18%] rounded-full border border-dashed border-mist/25" />
            <div aria-hidden className="compass-glow absolute inset-[28%] rounded-full bg-violet-light/55 blur-sm" />

            <div className="quiz-compass-core absolute left-1/2 top-1/2 z-10 grid h-[56%] w-[56%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-mist text-violet shadow-[0_18px_55px_rgba(16,6,28,0.32)] transition duration-500 group-hover/compass:rotate-[-5deg] group-hover/compass:shadow-[0_24px_65px_rgba(16,6,28,0.48)]">
              <div className="compass-core-breathe text-center">
                <svg viewBox="0 0 80 80" fill="none" className="quiz-compass-icon mx-auto text-violet transition-transform duration-700 group-hover/compass:rotate-45" aria-hidden>
                  <circle cx="40" cy="40" r="34" stroke="currentColor" strokeOpacity=".2" strokeWidth="1.5" />
                  <circle cx="40" cy="40" r="24" stroke="currentColor" strokeOpacity=".35" strokeWidth="1.5" strokeDasharray="2 4" />
                  <path d="M40 11v7m0 44v7M11 40h7m44 0h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path className="compass-needle" d="m49 29-5 15-15 7 5-15 15-7Z" fill="#F2709C" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                  <circle cx="40" cy="40" r="3" fill="currentColor" />
                </svg>
                <p className="quiz-compass-eyebrow mt-1 whitespace-nowrap font-extrabold uppercase text-violet/65">Find your north</p>
                <p className="quiz-compass-title mt-1 whitespace-nowrap font-display font-bold tracking-[-0.03em]">Soul Compass</p>
              </div>
            </div>

            <div className="quiz-compass-label absolute left-[3%] top-[24%] rounded-2xl border border-white/70 bg-mist text-ink shadow-lg transition duration-500 group-hover/compass:-translate-x-2 group-hover/compass:-rotate-3">
              <p className="quiz-compass-eyebrow font-bold uppercase text-violet/55">Discover</p>
              <p className="quiz-compass-label-title font-display font-bold">Your values</p>
            </div>
            <div className="quiz-compass-label absolute right-[1%] top-[33%] rounded-2xl bg-rose text-ink shadow-lg transition duration-500 group-hover/compass:translate-x-2 group-hover/compass:rotate-3">
              <p className="quiz-compass-eyebrow font-bold uppercase text-ink/55">Understand</p>
              <p className="quiz-compass-label-title font-display font-bold">Yourself</p>
            </div>
            <div className="quiz-compass-label absolute bottom-[17%] left-[12%] rounded-2xl border border-white/60 bg-lilac text-ink shadow-lg transition duration-500 group-hover/compass:-translate-x-1 group-hover/compass:translate-y-2">
              <p className="quiz-compass-eyebrow font-bold uppercase text-violet/55">Explore</p>
              <p className="quiz-compass-label-title font-display font-bold">Connection</p>
            </div>
            <span className="quiz-compass-time absolute bottom-[12%] right-[8%] rounded-full border border-mist/30 bg-violet font-bold text-mist shadow-md transition duration-500 group-hover/compass:translate-y-1">
              15 min · just for you
            </span>
            <span aria-hidden className="compass-beacon absolute left-[28%] top-[13%] h-2.5 w-2.5 rounded-full bg-rose shadow-[0_0_16px_rgba(242,112,156,.8)] transition-transform duration-500 group-hover/compass:scale-150" />
            <span aria-hidden className="compass-beacon compass-beacon-delay absolute bottom-[25%] right-[15%] h-2 w-2 rounded-full bg-petal transition-transform duration-500 group-hover/compass:scale-150" />
          </div>
        </div>
      </section>

      <section aria-labelledby="benefits-title" className="shell pt-16 sm:pt-24">
        <div className="mx-auto max-w-2xl text-center">
          <p data-reveal className="text-sm font-bold uppercase tracking-[0.16em] text-violet">A compass for you</p>
          <h2 data-reveal id="benefits-title" className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-5xl">
            Self-understanding is a lovely place to start.
          </h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3 sm:mt-14">
          {BENEFITS.map((benefit, index) => (
            <article
              key={benefit.number}
              data-reveal
              className={`group relative min-h-[230px] overflow-hidden rounded-[28px] p-6 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(36,19,47,0.12)] sm:p-8 ${
                index === 1 ? "bg-violet text-mist" : index === 2 ? "bg-petal text-ink" : "bg-lilac text-ink"
              }`}
            >
              <span aria-hidden className={`absolute -right-2 -top-7 font-display text-[112px] font-bold leading-none transition-transform duration-500 group-hover:scale-110 ${
                index === 1 ? "text-mist/[0.08]" : "text-violet/[0.08]"
              }`}>
                {benefit.number}
              </span>
              <div className="relative">
                <span className={`text-sm font-bold uppercase tracking-[0.14em] ${index === 1 ? "text-rose" : "text-violet/60"}`}>
                  Benefit {benefit.number}
                </span>
                <h3 className="mt-7 max-w-[18ch] font-display text-2xl font-semibold leading-tight tracking-[-0.03em]">
                  {benefit.title}
                </h3>
                <p className={`mt-3 max-w-[34ch] text-base leading-6 ${index === 1 ? "text-mist/75" : "text-ink/70"}`}>
                  {benefit.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="faq-title" className="shell mt-16 sm:mt-24">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <p data-reveal className="text-sm font-bold uppercase tracking-[0.16em] text-violet">Good questions</p>
            <h2 data-reveal id="faq-title" className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl">
              A few things you might be wondering.
            </h2>
            <p data-reveal className="mt-4 max-w-md text-base leading-6 text-ink/70">
              The quiz is on its way. Here’s what you can expect from Soul Compass.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq) => (
              <details
                key={faq.question}
                data-reveal
                className="group rounded-2xl border border-violet/10 bg-white px-5 py-4 shadow-[0_6px_20px_rgba(36,19,47,0.04)] open:bg-lilac/70 sm:px-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-violet text-mist transition-transform duration-300 group-open:rotate-45" aria-hidden>
                    <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                      <path d="M10 4v12M4 10h12" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl pr-10 text-base leading-6 text-ink/70">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="shell mt-16 sm:mt-24">
        <div data-reveal className="relative overflow-hidden rounded-[32px] bg-violet px-6 py-10 text-mist sm:px-12 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <Bloom className="pointer-events-none absolute -right-20 -top-28 w-[280px] text-violet-light/60" />
          <div className="relative max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-petal">While you wait</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl">
              Your next step can start with a conversation.
            </h2>
            <p className="mt-3 max-w-xl text-base leading-6 text-mist/75">
              Talk things through with a counsellor in a free first call.
            </p>
          </div>
          <div className="relative mt-7 w-full sm:w-auto lg:mt-0 lg:shrink-0">
            <SmoothLink href="/free-consultation" className="btn w-full max-w-[320px] whitespace-normal px-4 text-center text-sm leading-5 bg-rose text-ink sm:w-auto sm:whitespace-nowrap sm:px-6 sm:text-lg sm:leading-[27px]">
              <span className="min-w-0 whitespace-normal sm:whitespace-nowrap">Explore free consultation</span>
              <span aria-hidden className="shrink-0">→</span>
            </SmoothLink>
          </div>
        </div>
      </section>
    </main>
  );
}

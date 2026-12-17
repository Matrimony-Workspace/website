import { SmoothLink } from "@/components/motion/SmoothLink";
import { buildMetadata } from "@/lib/seo";
import { assertLocale } from "@/i18n/server";

function StepIcon({ kind }: { kind: "conversation" | "focus" | "direction" | "clarity" }) {
  const paths = {
    conversation: (
      <>
        <path d="M5 6.5h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7l-5 3v-3H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z" />
        <path d="M8 11.5h8M8 14.5h5" />
      </>
    ),
    focus: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="12" cy="12" r="1" />
      </>
    ),
    direction: (
      <>
        <path d="M4 17h5a3 3 0 0 0 3-3v-4a3 3 0 0 1 3-3h5" />
        <path d="m16 3 4 4-4 4" />
      </>
    ),
    clarity: (
      <>
        <path d="M12 3v3m0 12v3M3 12h3m12 0h3m-15.4-6.4 2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1" />
        <circle cx="12" cy="12" r="4" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="h-6 w-6">
      {paths[kind]}
    </svg>
  );
}

const STEPS = [
  {
    word: "Situation",
    prompt: "What’s happening?",
    description: "We begin with what brought you here, in your own words and at your own pace.",
    detail: "There’s no right way to start. Share what has been on your mind, and your counsellor will listen without judgement.",
    color: "bg-lilac",
    icon: "conversation",
  },
  {
    word: "Task",
    prompt: "What matters most?",
    description: "Together, we understand what you hope to change, strengthen, or make sense of.",
    detail: "We’ll make space for what matters to you and get clear on what you would like support with.",
    color: "bg-blush",
    icon: "focus",
  },
  {
    word: "Action",
    prompt: "What could help?",
    description: "Your counsellor helps you explore practical next steps that feel right for you.",
    detail: "Explore realistic options together, at a pace that feels comfortable and right for you.",
    color: "bg-petal",
    icon: "direction",
  },
  {
    word: "Result",
    prompt: "What are we working toward?",
    description: "We close with more clarity about a way forward that supports your relationship.",
    detail: "You’ll finish with a clearer next step and the reassurance that you can keep building from there.",
    color: "bg-lilac",
    icon: "clarity",
  },
] as const;

export async function generateMetadata({ params }: PageProps<"/[lang]/free-consultation">) {
  const lang = assertLocale((await params).lang);
  return buildMetadata({
    title: "Your free consultation",
    description: "Learn about the STAR approach used to make your first free counselling conversation clear and supportive.",
    path: `/${lang}/free-consultation`,
  });
}

export default function FreeConsultation() {
  return (
    <main className="relative overflow-hidden bg-mist pb-20 sm:pb-28">
      <section className="relative isolate overflow-hidden bg-violet text-mist">
        <div className="shell relative grid min-h-[360px] items-center gap-8 py-10 sm:min-h-[420px] sm:py-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:py-10">
          <div className="max-w-3xl">
            <p data-reveal className="inline-flex rounded-full border border-mist/25 bg-mist/10 px-4 py-1.5 text-sm font-semibold text-petal">
              Your first conversation · 30 minutes · Absolutely free
            </p>
            <h1 data-reveal className="mt-5 font-display text-[38px] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-[48px] lg:text-[58px]">
              A little clarity can change <span className="text-rose">everything.</span>
            </h1>
            <p data-reveal className="mt-5 max-w-xl text-base leading-6 text-mist/80 sm:text-lg sm:leading-7">
              No pressure to have it all figured out. Your counsellor will listen, understand what matters to you, and help you find a thoughtful next step.
            </p>
          </div>

          <div data-reveal className="group/conversation relative mx-auto w-full max-w-[340px] px-3 py-7">
            <div aria-hidden className="absolute inset-5 rounded-full bg-gradient-to-br from-rose/30 via-violet-light/50 to-orchid/50 blur-2xl" />
            <div aria-hidden className="absolute inset-[12%] rounded-full border border-mist/15 transition-transform duration-700 group-hover/conversation:scale-105 group-hover/conversation:rotate-6" />
            <div aria-hidden className="absolute inset-[20%] rounded-full border border-dashed border-mist/25 transition-transform duration-1000 group-hover/conversation:-rotate-12" />

            <div className="consultation-float mx-auto max-w-[290px]">
              <div className="relative rounded-[30px] border border-white/80 bg-mist p-5 text-ink shadow-[0_22px_60px_rgba(20,8,35,0.34)] transition duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover/conversation:-translate-y-2 group-hover/conversation:rotate-[1deg] group-hover/conversation:shadow-[0_32px_70px_rgba(20,8,35,0.46)] sm:p-6">
                <div className="flex items-center gap-3 border-b border-violet/10 pb-4">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-violet text-rose">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden>
                      <path d="M4 5.5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-5l-4 3v-3H4a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2Z" />
                      <path d="M17 9h3a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-1v2l-3-2h-3a2 2 0 0 1-2-2" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-violet/60">A gentle first step</p>
                    <p className="font-display text-lg font-bold leading-5">A space to talk</p>
                  </div>
                  <span className="ml-auto flex h-2.5 w-2.5">
                    <span className="absolute h-2.5 w-2.5 animate-ping rounded-full bg-rose/70" />
                    <span className="relative h-2.5 w-2.5 rounded-full bg-rose" />
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="consultation-float max-w-[88%] rounded-[18px] rounded-bl-[5px] bg-lilac px-4 py-3 transition-transform duration-500 group-hover/conversation:-translate-x-1">
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-violet/55">You can begin with</p>
                    <p className="mt-1 text-sm font-semibold leading-5 text-ink">Whatever’s been on your mind.</p>
                  </div>
                  <div className="consultation-float consultation-float-delay ml-auto max-w-[91%] rounded-[18px] rounded-br-[5px] bg-violet px-4 py-3 text-mist transition-transform duration-500 group-hover/conversation:translate-x-1">
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-petal">And take it</p>
                    <p className="mt-1 text-sm font-semibold leading-5">One step at a time. No pressure.</p>
                  </div>
                  <div className="flex items-center gap-1.5 px-1 pt-1" aria-hidden>
                    <span className="h-1.5 w-1.5 rounded-full bg-rose" />
                    <span className="h-1.5 w-1.5 rounded-full bg-rose/60" />
                    <span className="h-1.5 w-1.5 rounded-full bg-rose/30" />
                    <span className="ml-1 text-[10px] font-medium text-ink/45">A calm, confidential conversation</span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between rounded-2xl border border-violet/10 bg-white/80 px-3.5 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-blush text-violet">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className="h-4 w-4" aria-hidden>
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold leading-4">30 minutes</p>
                      <p className="mt-0.5 text-[10px] text-ink/55">Just for you</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-rose px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.1em] text-ink">Free</span>
                </div>
              </div>
            </div>

            <span className="absolute right-0 top-3 rotate-3 rounded-full bg-rose px-4 py-2 text-xs font-bold text-ink shadow-lg transition-transform duration-500 group-hover/conversation:rotate-0 group-hover/conversation:translate-y-1">
              Your first call is free
            </span>
            <span className="absolute bottom-2 left-0 -rotate-3 rounded-full border border-white/50 bg-mist/95 px-3.5 py-2 text-[10px] font-bold text-violet shadow-lg transition-transform duration-500 group-hover/conversation:rotate-0 group-hover/conversation:-translate-y-1">
              Private · Supportive · Yours
            </span>
          </div>
        </div>
      </section>

      <section aria-labelledby="star-steps-title" className="shell relative z-10 pt-10 sm:pt-14">
        <div className="mb-8 max-w-2xl sm:mb-12">
          <p data-reveal className="text-sm font-bold uppercase tracking-[0.16em] text-violet">A gentle starting point</p>
          <h2 data-reveal id="star-steps-title" className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-5xl">
            Four steps. One conversation that’s about you.
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <details
              key={step.word}
              data-reveal
              className={`group relative isolate min-h-[260px] overflow-hidden rounded-[28px] ${step.color} p-6 shadow-[0_8px_24px_rgba(36,19,47,0.06)] transition duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(36,19,47,0.13)] open:shadow-[0_20px_40px_rgba(36,19,47,0.13)] sm:p-7`}
            >
              <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 -z-10 h-36 w-36 rounded-full border-[22px] border-white/25 transition-transform duration-700 group-hover:scale-125" />
              <summary className="relative flex min-h-[210px] cursor-pointer list-none flex-col [&::-webkit-details-marker]:hidden">
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/75 text-violet shadow-sm transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-110">
                    <StepIcon kind={step.icon} />
                  </span>
                  <span aria-hidden className="mt-5 grid h-8 w-8 place-items-center rounded-full bg-white/70 text-violet transition-transform duration-300 group-open:rotate-45">
                    <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                      <path d="M10 4v12M4 10h12" />
                    </svg>
                  </span>
                </div>
                <h3 className="mt-8 font-display text-[26px] font-semibold leading-tight tracking-[-0.03em]">
                  {step.prompt}
                </h3>
                <p className="mt-3 text-[16px] leading-6 text-ink/75">{step.description}</p>
                <span className="mt-auto pt-5 text-sm font-bold text-violet underline decoration-violet/30 underline-offset-4">
                  Explore this step
                </span>
              </summary>
              <div className="mt-4 border-t border-violet/20 pt-4 text-[15px] leading-6 text-ink/80">
                {step.detail}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="shell mt-16 sm:mt-24">
        <div data-reveal className="relative overflow-hidden rounded-[32px] bg-blush px-6 py-10 sm:px-12 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div aria-hidden className="absolute -right-14 -top-24 h-60 w-60 rounded-full border-[32px] border-white/35" />
          <div className="relative max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-violet">Whenever you’re ready</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl">
              Start with a conversation. Take it one step at a time.
            </h2>
            <p className="mt-3 max-w-xl text-base leading-6 text-ink/75">
              Head back to the free consultation section to continue.
            </p>
          </div>
          <div className="relative mt-7 w-full lg:mt-0 lg:w-auto lg:shrink-0">
            <SmoothLink href="/#free-consultation" className="btn w-full max-w-full whitespace-normal px-4 text-center text-sm leading-5 bg-violet text-mist sm:w-auto sm:whitespace-nowrap sm:px-6 sm:text-lg sm:leading-[27px]">
              <span className="min-w-0 whitespace-normal sm:whitespace-nowrap">Back to free consultation</span>
              <span aria-hidden className="shrink-0">→</span>
            </SmoothLink>
          </div>
        </div>
      </section>
    </main>
  );
}

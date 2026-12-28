import { assertLocale, getContent } from "@/i18n/server";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/workshops">) {
  const lang = assertLocale((await params).lang);
  const t = getContent(lang).pages.workshops;
  return buildMetadata({
    title: t.metaTitle,
    description: t.metaDescription,
    path: `/${lang}/workshops`,
  });
}

export default async function WorkshopsPage({ params }: PageProps<"/[lang]/workshops">) {
  const lang = assertLocale((await params).lang);
  const t = getContent(lang).pages.workshops;

  return (
    <main className="overflow-hidden bg-mist pb-20 sm:pb-28">
      <section className="relative isolate min-h-[560px] overflow-hidden bg-violet text-mist sm:min-h-[620px]">
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-28 -top-36 h-80 w-80 rounded-full border-[1px] border-petal/20 sm:h-[430px] sm:w-[430px]" />
          <div className="absolute -bottom-40 -left-28 h-96 w-96 rounded-full border-[56px] border-violet-light/45 sm:h-[520px] sm:w-[520px] sm:border-[72px]" />
          <div className="absolute bottom-12 right-[8%] h-px w-20 bg-rose/80 sm:w-32" />
        </div>

        <div className="shell relative flex min-h-[560px] flex-col justify-between py-12 sm:min-h-[620px] sm:py-16 lg:py-20">
          <div data-reveal className="flex items-center justify-between gap-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-petal">
              {t.heroEyebrow}
            </p>
            <p className="inline-flex shrink-0 items-center gap-2 rounded-full border border-mist/20 bg-mist/10 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-mist">
              <span className="h-1.5 w-1.5 rounded-full bg-rose" />
              {t.comingSoon}
            </p>
          </div>

          <div className="my-12 max-w-5xl sm:my-16">
            <h1 data-reveal className="font-display text-[clamp(2.75rem,9vw,6.25rem)] font-semibold leading-[0.92] tracking-[-0.055em]">
              {t.heroTitle}
              <span className="mt-2 block text-rose">{t.heroAccent}</span>
            </h1>
          </div>

          <div data-reveal className="border-l border-petal/60 pl-5">
            <p className="max-w-[620px] text-base leading-7 text-mist/78 sm:text-lg sm:leading-8">
              {t.heroIntro}
            </p>
          </div>
        </div>
      </section>

      <section className="shell pt-16 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <p data-reveal className="text-sm font-bold uppercase tracking-[0.16em] text-violet">
            {t.splitEyebrow}
          </p>
          <h2 data-reveal className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-5xl">
            {t.splitTitle}
          </h2>
        </div>
      </section>
    </main>
  );
}

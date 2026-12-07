import { REVIEW_CASES } from '../data/visaData';

interface ReviewCasesSectionProps {
  onSelectSituation: (note: string) => void;
}

export function ReviewCasesSection({
  onSelectSituation,
}: ReviewCasesSectionProps) {
  return (
    <section className="px-page-margin md:px-0 py-section bg-light-surface">
      <div className="max-w-6xl mx-auto md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <p className="font-mono text-mono-sm text-light-primary">
              05 · Hồ sơ cần làm rõ
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Hồ sơ có điểm cần làm rõ, Visa5S hỗ trợ thế nào?
            </h2>
          </div>
          <a
            href="#tu-van"
            className="w-fit inline-flex items-center justify-center px-gutter-lg py-2.5 min-h-[44px] rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low font-label text-label-md transition-colors whitespace-nowrap"
          >
            Gửi tình huống hồ sơ của bạn
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md md:gap-gutter-lg items-stretch">
          {REVIEW_CASES.map((item) => (
            <article
              key={item.id}
              className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant"
            >
              <div className="flex flex-col gap-gutter-sm">
                <header className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-light-primary text-title-lg shrink-0"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <h3 className="font-title text-title-md text-light-on-surface text-balance">
                    {item.title}
                  </h3>
                </header>
                <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onSelectSituation(`Tình huống hồ sơ: ${item.title}`)
                }
                className="w-fit font-label text-label-md text-light-primary underline underline-offset-4 hover:text-light-primary-container cursor-pointer text-left"
              >
                Tư vấn trường hợp này →
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

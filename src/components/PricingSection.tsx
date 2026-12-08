import { SUMMARY_PRICE_CARDS, VisaNeed } from '../data/visaData';

interface PricingSectionProps {
  onSelectPackage: (options: {
    need: VisaNeed;
    region?: string;
    note?: string;
  }) => void;
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {

  return (
    <section id="gia" className="px-page-margin md:px-0 py-section bg-light-surface">
      <div className="max-w-6xl mx-auto md:px-gutter-lg flex flex-col gap-gutter-xl">
        {/* Heading + Summary Cards */}
        <div className="flex flex-col gap-gutter-sm max-w-3xl">
          <p className="font-mono text-mono-sm text-light-primary">
            01 · Giá dịch vụ trọn gói
          </p>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Giá dịch vụ visa Hàn Quốc trọn gói bao nhiêu?
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
            Giá phụ thuộc vào loại visa, khu vực tiếp nhận hồ sơ (tùy nơi bạn cư trú) và thời gian xét duyệt bạn chọn.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          {SUMMARY_PRICE_CARDS.map((card) => (
            <article
              key={card.id}
              className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant"
            >
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">
                  {card.title}
                </h3>
                <div className="flex items-baseline gap-1.5 pt-1">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Chỉ từ
                  </span>
                  <span className="font-headline text-headline-md text-light-secondary tabular-nums">
                    {card.priceFrom}
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant pt-1">
                  {card.note}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectPackage({ need: card.needValue })}
                className="w-full inline-flex items-center justify-center px-gutter-md py-2.5 min-h-[44px] rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-primary hover:bg-light-primary hover:text-light-on-primary font-label text-label-md transition-colors duration-state-change cursor-pointer whitespace-nowrap"
              >
                Nhận báo giá gói này
              </button>
            </article>
          ))}
        </div>

        <p className="font-body text-body-md text-light-on-surface bg-light-surface-container-low p-gutter-md rounded-lg border border-light-outline-variant">
          Giá trọn gói đã gồm lệ phí visa, phí trung tâm visa, dịch thuật, phí dịch vụ và VAT 8%. Không phát sinh.
        </p>
      </div>
    </section>
  );
}

import { SPEED_TIERS } from '../data/visaData';

export function TimelineSection() {
  return (
    <section
      id="thoi-gian"
      className="px-page-margin md:px-0 py-section bg-light-surface-container-low border-y border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-3xl">
          <p className="font-mono text-mono-sm text-light-primary">
            02 · Thời gian xử lý & trình diện
          </p>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Làm visa Hàn qua Visa5S mất bao lâu, có phải lên trung tâm không?
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
            Áp dụng tham khảo cho visa du lịch 3 tháng 1 lần nộp tại khu vực Hà Nội. Thời gian xét duyệt tính theo ngày làm việc, kể từ sau ngày hồ sơ được nộp vào trung tâm visa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {SPEED_TIERS.map((tier) => (
            <article
              key={tier.id}
              className={`h-full flex flex-col justify-between gap-gutter-sm p-gutter-lg rounded-lg border ${
                tier.highlight
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant'
              }`}
            >
              <div className="flex flex-col gap-gutter-xs">
                <span
                  className={`font-headline text-headline-md tabular-nums ${
                    tier.highlight ? 'text-light-on-primary' : 'text-light-primary'
                  }`}
                >
                  {tier.days}
                </span>
                <p
                  className={`font-title text-title-md ${
                    tier.highlight
                      ? 'text-light-on-primary'
                      : 'text-light-on-surface'
                  }`}
                >
                  {tier.appearance}
                </p>
              </div>
              <p
                className={`font-body text-body-sm ${
                  tier.highlight
                    ? 'text-light-on-primary/90'
                    : 'text-light-on-surface-variant'
                }`}
              >
                {tier.description}
              </p>
            </article>
          ))}
        </div>

        <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant bg-light-surface-container-lowest p-gutter-md rounded-lg border border-light-outline-variant">
          Khu vực miền Trung có gói 5 và 10 ngày làm việc; khu vực miền Nam có gói 6, 9 và 16 ngày làm việc. Visa thăm thân và công tác có khung thời gian và mức giá riêng trong bảng giá phía trên.
        </p>
      </div>
    </section>
  );
}

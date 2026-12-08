import { WHY_CHOOSE_ITEMS } from '../data/visaData';

export function WhyChooseSection() {
  return (
    <section className="px-page-margin md:px-0 py-section bg-light-surface-container-low border-y border-light-outline-variant">
      <div className="max-w-6xl mx-auto md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-3xl">
          <p className="font-mono text-mono-sm text-light-primary">
            07 · Giá trị & cam kết minh bạch
          </p>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Vì sao chọn Visa5S làm visa Hàn Quốc?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md md:gap-gutter-lg items-stretch">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <article
              key={item.id}
              className="h-full flex flex-col gap-gutter-sm p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant"
            >
              <span
                className="material-symbols-outlined text-light-primary text-title-lg"
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <h3 className="font-title text-title-md text-light-on-surface text-balance">
                {item.title}
              </h3>
              <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <p className="font-body text-body-md text-light-on-surface bg-light-surface-container-lowest p-gutter-md rounded-lg border border-light-outline-variant text-pretty">
          <strong>Cam kết minh bạch:</strong> Visa5S không nhận dịch vụ “bao đậu”. Nếu hồ sơ chưa phù hợp ở thời điểm hiện tại, chuyên viên sẽ trao đổi thẳng thắn trước khi bạn quyết định.
        </p>
      </div>
    </section>
  );
}

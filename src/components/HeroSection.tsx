import { useState } from 'react';
import { HERO_IMAGE, HERO_TRUST_POINTS, KVAC_NOTICE } from '../data/visaData';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section className="bg-light-surface-container-lowest border-b border-light-outline-variant px-page-margin md:px-0 pt-gutter-lg pb-gutter-xl md:py-section">
      <div className="max-w-6xl mx-auto md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          {/* Breadcrumb */}
          <nav
            aria-label="Đường dẫn"
            className="flex flex-wrap items-center gap-1.5 font-body text-body-sm text-light-on-surface-variant"
          >
            <a href="#top" className="hover:text-light-primary">
              Trang chủ
            </a>
            <span aria-hidden="true">/</span>
            <a href="#gia" className="hover:text-light-primary">
              Dịch vụ visa
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-light-on-surface font-medium">
              Visa Hàn Quốc
            </span>
          </nav>

          {/* Official LSQ / KVAC Notice */}
          <div className="p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
            <div className="flex items-start gap-gutter-sm">
              <span
                className="material-symbols-outlined text-light-primary text-title-md shrink-0 mt-0.5"
                aria-hidden="true"
              >
                verified
              </span>
              <p className="font-body text-body-sm md:text-body-md text-light-on-surface text-pretty">
                {KVAC_NOTICE.summary}
              </p>
            </div>
            <div className="pl-7 flex flex-col gap-gutter-xs">
              <a
                id="kvac-notice-link"
                href={KVAC_NOTICE.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-label text-label-md text-light-primary underline underline-offset-4 w-fit"
              >
                <span>{KVAC_NOTICE.linkLabel}</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  open_in_new
                </span>
              </a>
              <p className="font-mono text-mono-sm text-light-on-surface-variant break-words">
                {KVAC_NOTICE.legalMeta}
              </p>
            </div>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Dịch vụ Visa Hàn Quốc trọn gói – nhanh – uy tín
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            Visa5S hỗ trợ từ chuẩn bị hồ sơ, dịch thuật đến nộp và nhận visa. Có gói nhanh và gói tiêu chuẩn linh hoạt theo lịch bay. Giá trọn gói đã gồm lệ phí lãnh sự, dịch thuật, phí dịch vụ và VAT – minh bạch chi phí, tư vấn tận tâm.
          </p>

          {/* Trust highlights */}
          <ul className="flex flex-col gap-1.5">
            {HERO_TRUST_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface"
              >
                <span
                  className="material-symbols-outlined text-success text-title-md shrink-0"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-gutter-sm sm:gap-gutter-md pt-gutter-xs">
            <a
              href="#tu-van"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg sm:px-gutter-xl py-3.5 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container transition-colors duration-state-change ease-state-change whitespace-nowrap"
            >
              <span className="font-label text-label-lg">Nhận tư vấn hồ sơ</span>
            </a>
            <a
              href="#gia"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg sm:px-gutter-xl py-3.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change whitespace-nowrap"
            >
              <span className="font-label text-label-lg">
                Xem bảng giá cập nhật
              </span>
            </a>
          </div>
        </div>

        <figure className="lg:col-span-5 pt-gutter-sm lg:pt-0">
          {imageError ? (
            <div
              role="img"
              aria-label={HERO_IMAGE.alt}
              className="w-full aspect-video lg:aspect-[4/3] rounded-lg lg:rounded-xl border border-light-outline-variant bg-gradient-to-br from-light-primary to-light-primary-container text-light-on-primary flex flex-col items-center justify-center gap-gutter-sm p-gutter-lg text-center"
            >
              <span className="material-symbols-outlined text-[40px]" aria-hidden="true">
                flight_takeoff
              </span>
              <span className="font-headline text-title-md">Seoul, Hàn Quốc</span>
              <span className="font-body text-body-sm text-light-on-primary/80 max-w-xs">
                Hỗ trợ chuẩn bị hồ sơ du lịch, công tác, thăm thân và visa 5 năm / 10 năm
              </span>
            </div>
          ) : (
            <img
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              referrerPolicy="no-referrer"
              loading="eager"
              onError={() => setImageError(true)}
              className="w-full aspect-video lg:aspect-[4/3] object-cover rounded-lg lg:rounded-xl border border-light-outline-variant"
            />
          )}
          <figcaption className="mt-gutter-sm px-gutter-md py-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-0.5">
            <span className="font-title text-title-md text-light-primary">
              {HERO_IMAGE.captionTitle}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant flex items-center gap-1.5">
              <span
                className="material-symbols-outlined text-[16px] text-light-secondary shrink-0"
                aria-hidden="true"
              >
                location_on
              </span>
              <span>{HERO_IMAGE.captionAddress}</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

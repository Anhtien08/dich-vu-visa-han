import { useState } from 'react';
import {
  HOTLINE_DISPLAY,
  HOTLINE_TEL,
  PRICING_ROWS,
  PricingRow,
  pushGtmEvent,
  RegionFilter,
  SUMMARY_PRICE_CARDS,
  VisaNeed,
  VisaTabKey,
} from '../data/visaData';

interface PricingSectionProps {
  onSelectPackage: (options: {
    need: VisaNeed;
    region?: string;
    note?: string;
  }) => void;
}

const VISA_TABS: Array<{ key: VisaTabKey; label: string }> = [
  { key: 'du-lich', label: 'Du lịch' },
  { key: 'cong-tac', label: 'Công tác' },
  { key: 'tham-than', label: 'Thăm thân' },
];

const REGION_FILTERS: RegionFilter[] = [
  'Tất cả',
  'Miền Bắc',
  'Miền Trung',
  'Miền Nam',
];

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  const [activeTab, setActiveTab] = useState<VisaTabKey>('du-lich');
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('Tất cả');

  const filteredRows = PRICING_ROWS.filter((row) => {
    if (row.tab !== activeTab) return false;
    if (regionFilter === 'Tất cả') return true;
    return row.region === regionFilter || row.region === 'Cả nước';
  });

  const handleRowSelect = (row: PricingRow) => {
    onSelectPackage({
      need: row.needValue,
      region: row.region === 'Cả nước' ? '' : row.region,
      note: `Quan tâm gói: ${row.visaType} (${row.region}) · ${row.processingTime} · ${row.price}`,
    });
  };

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
                onClick={() => {
                  setActiveTab(card.tabTarget);
                  onSelectPackage({ need: card.needValue });
                }}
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

        {/* Detailed Interactive Table */}
        <div className="flex flex-col gap-gutter-md p-gutter-lg md:p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
            <h3 className="font-headline text-title-lg md:text-headline-md text-light-on-surface">
              Bảng giá dịch vụ visa Hàn Quốc
            </h3>

            {/* Visa Category Tabs */}
            <div
              role="tablist"
              aria-label="Nhóm visa Hàn Quốc"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-light-surface-container-low border border-light-outline-variant w-fit"
            >
              {VISA_TABS.map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveTab(tab.key);
                      setRegionFilter('Tất cả');
                    }}
                    className={`px-gutter-md py-2 min-h-[40px] rounded-md font-label text-label-md transition-colors duration-state-change cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-light-primary text-light-on-primary'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Region Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-label text-label-sm text-light-on-surface-variant mr-1">
              Khu vực nộp hồ sơ:
            </span>
            {REGION_FILTERS.map((region) => {
              const isSelected = regionFilter === region;
              if (
                activeTab !== 'du-lich' &&
                region === 'Miền Trung'
              ) {
                return null;
              }
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => setRegionFilter(region)}
                  className={`px-3 py-1.5 min-h-[36px] rounded-md font-label text-label-sm border transition-colors duration-state-change cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-light-surface-container border-light-primary text-light-primary'
                      : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {region}
                </button>
              );
            })}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto border border-light-outline-variant rounded-lg">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-light-surface-container-low border-b border-light-outline-variant font-label text-label-md text-light-on-surface">
                  <th className="py-3.5 px-4 whitespace-nowrap">Khu vực</th>
                  <th className="py-3.5 px-4">Loại visa</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">
                    Yêu cầu trình diện
                  </th>
                  <th className="py-3.5 px-4 whitespace-nowrap">
                    Thời gian xử lý
                  </th>
                  <th className="py-3.5 px-4 whitespace-nowrap text-right">
                    Phí dịch vụ trọn gói
                  </th>
                  <th className="py-3.5 px-4 text-right whitespace-nowrap">
                    Đăng ký
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
                {filteredRows.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-light-surface-container-low/60 transition-colors"
                  >
                    <td className="py-3.5 px-4 font-medium text-light-on-surface whitespace-nowrap">
                      {row.region}
                    </td>
                    <td className="py-3.5 px-4 text-light-on-surface">
                      {row.visaType}
                    </td>
                    <td className="py-3.5 px-4 text-light-on-surface-variant whitespace-nowrap">
                      {row.requiresAppearance}
                    </td>
                    <td className="py-3.5 px-4 text-light-on-surface-variant tabular-nums whitespace-nowrap">
                      {row.processingTime}
                    </td>
                    <td className="py-3.5 px-4 text-right font-semibold text-light-primary tabular-nums whitespace-nowrap">
                      {row.price}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleRowSelect(row)}
                        className="px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Chọn gói
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Pricing Cards */}
          <div className="flex flex-col gap-gutter-sm md:hidden">
            {filteredRows.map((row) => (
              <div
                key={row.id}
                className="p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-label text-label-sm text-light-primary">
                      {row.region}
                    </span>
                    <h4 className="font-title text-title-md text-light-on-surface">
                      {row.visaType}
                    </h4>
                  </div>
                  <span className="font-headline text-title-md text-light-secondary tabular-nums whitespace-nowrap">
                    {row.price}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  <span>Trình diện: {row.requiresAppearance}</span>
                  <span aria-hidden="true">·</span>
                  <span>{row.processingTime}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleRowSelect(row)}
                  className="w-full py-2.5 min-h-[44px] rounded-full bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
                >
                  Chọn gói này
                </button>
              </div>
            ))}
          </div>

          {/* Fee inclusions & CTA note */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md pt-gutter-sm">
            <div className="p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
              <p className="font-title text-title-md text-light-on-surface">
                Phí dịch vụ trọn gói bao gồm:
              </p>
              <ul className="list-disc pl-5 font-body text-body-sm text-light-on-surface-variant flex flex-col gap-1">
                <li>Lệ phí visa (phí lãnh sự) và phí trung tâm visa Hàn Quốc (KVAC).</li>
                <li>Phí dịch thuật giấy tờ cơ bản và phí dịch vụ Visa5S.</li>
                <li>Thuế Giá trị gia tăng 8% (chưa bao gồm phí xử lý hồ sơ khẩn nếu có).</li>
              </ul>
              <p className="font-body text-body-sm text-light-on-surface-variant pt-1">
                Lưu ý: Thời gian xét duyệt visa được tính từ sau ngày nộp hồ sơ lên Trung tâm visa Hàn Quốc.
              </p>
            </div>

            <div className="p-gutter-md rounded-lg bg-light-surface-container border border-light-outline-variant flex flex-col justify-between gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <p className="font-title text-title-md text-light-on-surface">
                  Chưa biết chọn gói nào?
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Hãy gửi 3 thông tin: loại visa, tỉnh/thành đang ở và tháng dự kiến đi. Chuyên viên Visa5S sẽ tư vấn gói phù hợp và báo giá rõ ràng trước khi bạn quyết định.
                </p>
              </div>
              <div className="flex flex-wrap gap-gutter-sm">
                <a
                  href="#tu-van"
                  className="inline-flex items-center justify-center px-gutter-md py-2.5 min-h-[44px] rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container font-label text-label-md transition-colors whitespace-nowrap"
                >
                  Nhận tư vấn chọn gói
                </a>
                <a
                  href={HOTLINE_TEL}
                  onClick={() => pushGtmEvent('phone_click', { channel: 'hotline' })}
                  className="inline-flex items-center justify-center gap-1.5 px-gutter-md py-2.5 min-h-[44px] rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-primary font-label text-label-md whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    call
                  </span>
                  <span className="tabular-nums">{HOTLINE_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

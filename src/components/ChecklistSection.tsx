import { useState } from 'react';
import {
  CHECKLIST_TABS,
  CLIENT_PREPARES,
  VISA5S_HANDLES,
  VisaNeed,
  VisaTabKey,
} from '../data/visaData';

interface ChecklistSectionProps {
  onSelectNeed: (need: VisaNeed) => void;
}

export function ChecklistSection({ onSelectNeed }: ChecklistSectionProps) {
  const [activeTab, setActiveTab] = useState<VisaTabKey>('du-lich');

  const currentTab =
    CHECKLIST_TABS.find((t) => t.key === activeTab) ?? CHECKLIST_TABS[0];

  return (
    <section id="ho-so" className="px-page-margin md:px-0 py-section bg-light-surface">
      <div className="max-w-6xl mx-auto md:px-gutter-lg flex flex-col gap-gutter-xl">
        {/* Part A: Visa5S lo gì, bạn chuẩn bị gì */}
        <div className="flex flex-col gap-gutter-sm max-w-3xl">
          <p className="font-mono text-mono-sm text-light-primary">
            03 · Phân chia trách nhiệm & danh mục hồ sơ
          </p>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Làm visa Hàn tại Visa5S: Visa5S lo gì, bạn chuẩn bị gì?
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
            Bạn chuẩn bị 4 nhóm giấy tờ: cá nhân, công việc, tài chính và thông tin chuyến đi. Visa5S lo phần còn lại, từ rà hồ sơ, điền đơn, lịch trình, đặt phòng đến nộp hồ sơ và nhận kết quả.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
          <article className="h-full p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md">
            <header className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-light-primary text-title-lg"
                aria-hidden="true"
              >
                task_alt
              </span>
              <h3 className="font-headline text-title-lg text-light-primary">
                Visa5S lo
              </h3>
            </header>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant list-disc pl-5">
              {VISA5S_HANDLES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="h-full p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md">
            <header className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-light-secondary text-title-lg"
                aria-hidden="true"
              >
                folder_open
              </span>
              <h3 className="font-headline text-title-lg text-light-on-surface">
                Bạn chuẩn bị
              </h3>
            </header>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant list-disc pl-5">
              {CLIENT_PREPARES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>

        {/* Part B: Detailed Document Checklist by Visa Type */}
        <div className="p-gutter-lg md:p-gutter-xl rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
            <div>
              <h3 className="font-headline text-title-lg md:text-headline-md text-light-on-surface">
                Hồ sơ xin visa Hàn Quốc
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                Chọn mục đích chuyến đi để xem danh mục giấy tờ chi tiết theo quy định tiếp nhận.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Hồ sơ theo loại visa"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant w-fit"
            >
              {CHECKLIST_TABS.map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.key)}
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {currentTab.categories.map((cat) => (
              <div
                key={cat.heading}
                className="p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-sm"
              >
                <h4 className="font-title text-title-md text-light-primary">
                  {cat.heading}
                </h4>

                {cat.bullets && (
                  <ul className="flex flex-col gap-1.5 font-body text-body-sm md:text-body-md text-light-on-surface-variant list-disc pl-5">
                    {cat.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}

                {cat.subgroups && (
                  <div className="flex flex-col gap-gutter-sm">
                    {cat.subgroups.map((sg) => (
                      <div key={sg.role} className="flex flex-col gap-1">
                        <p className="font-label text-label-md text-light-on-surface">
                          Nếu là {sg.role.toLowerCase()}:
                        </p>
                        <ul className="flex flex-col gap-1 font-body text-body-sm text-light-on-surface-variant list-disc pl-5">
                          {sg.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {currentTab.regionalNote && (
            <p className="font-body text-body-sm md:text-body-md text-light-on-surface bg-light-surface-container-lowest p-gutter-md rounded-lg border border-light-outline-variant">
              <strong>Lưu ý theo khu vực nộp hồ sơ:</strong> {currentTab.regionalNote}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Cần checklist riêng theo nghề nghiệp và tỉnh/thành hộ khẩu của bạn?
            </p>
            <button
              type="button"
              onClick={() => onSelectNeed(currentTab.needValue)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container transition-colors duration-state-change cursor-pointer whitespace-nowrap"
            >
              <span className="font-label text-label-lg">
                Nhận checklist theo trường hợp của tôi
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

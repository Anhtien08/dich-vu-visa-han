import { useState } from 'react';
import { FAQ_ITEMS } from '../data/visaData';

export function FaqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'faq-office': true,
  });

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="faq" className="px-page-margin md:px-0 py-section bg-light-surface">
      <div className="max-w-4xl mx-auto md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <p className="font-mono text-mono-sm text-light-primary">
            07 · Giải đáp nhanh
          </p>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Câu hỏi thường gặp
          </h2>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          {FAQ_ITEMS.map((item) => {
            const isOpen = Boolean(openIds[item.id]);
            return (
              <div
                key={item.id}
                className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-answer`}
                  onClick={() => toggleItem(item.id)}
                  className="w-full flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md cursor-pointer select-none text-left min-h-[48px]"
                >
                  <span className="font-title text-title-md text-light-on-surface">
                    {item.question}
                  </span>
                  <span
                    className={`material-symbols-outlined text-light-on-surface-variant transition-transform duration-state-change shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={`${item.id}-answer`}
                    className="px-gutter-lg pb-gutter-lg pt-gutter-xs border-t border-light-outline-variant"
                  >
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

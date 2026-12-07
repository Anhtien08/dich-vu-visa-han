import { HOTLINE_TEL, pushGtmEvent } from '../data/visaData';

export function MobileStickyBar() {
  return (
    <div
      id="mobile-sticky-bar"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-light-surface-container-lowest border-t border-light-outline-variant px-page-margin py-2.5"
    >
      <div className="flex items-center gap-gutter-sm">
        <a
          href={HOTLINE_TEL}
          onClick={() => pushGtmEvent('phone_click', { channel: 'hotline' })}
          data-track="phone_click"
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 min-h-[44px] rounded-full bg-light-primary text-light-on-primary font-label text-label-md whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            call
          </span>
          <span>Gọi</span>
        </a>
        <a
          href="#tu-van"
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 min-h-[44px] rounded-full bg-light-secondary text-light-on-secondary font-label text-label-md whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            edit_note
          </span>
          <span>Tư vấn</span>
        </a>
      </div>
    </div>
  );
}

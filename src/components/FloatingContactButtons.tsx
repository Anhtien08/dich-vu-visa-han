import {
  HOTLINE_DISPLAY,
  HOTLINE_TEL,
  pushGtmEvent,
  ZALO_URL,
} from '../data/visaData';

export function FloatingContactButtons() {
  return (
    <div
      aria-label="Liên hệ nhanh"
      className="fixed right-3 sm:right-5 bottom-20 md:bottom-6 z-40 flex flex-col items-end gap-2.5"
    >
      <a
        href={ZALO_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Nhắn Zalo Visa5S"
        data-track="zalo_click"
        onClick={() => pushGtmEvent('zalo_click', { channel: 'floating_zalo' })}
        className="inline-flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] sm:px-4 sm:py-2.5 rounded-full bg-[#0068FF] text-white hover:bg-[#0057D9] shadow-md transition-transform duration-state-change hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0068FF]"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M12 2C6.477 2 2 6.145 2 11.258c0 2.91 1.454 5.504 3.727 7.197-.11.98-.467 2.28-1.158 3.231-.136.187.018.442.244.398 1.565-.307 3.247-.954 4.217-1.416.935.242 1.933.374 2.97.374 5.523 0 10-4.145 10-9.258C22 6.145 17.523 2 12 2Z"
            fill="currentColor"
          />
          <text
            x="12"
            y="14"
            textAnchor="middle"
            fill="#0068FF"
            fontSize="6.5"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            Zalo
          </text>
        </svg>
        <span className="hidden sm:inline font-label text-label-md whitespace-nowrap">
          Chat Zalo
        </span>
      </a>

      <a
        href={HOTLINE_TEL}
        aria-label={`Gọi hotline ${HOTLINE_DISPLAY}`}
        data-track="phone_click"
        onClick={() =>
          pushGtmEvent('phone_click', { channel: 'floating_hotline' })
        }
        className="inline-flex items-center justify-center gap-2 min-w-[44px] min-h-[44px] sm:px-4 sm:py-2.5 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container shadow-md transition-transform duration-state-change hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
      >
        <span className="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">
          call
        </span>
        <span className="hidden sm:inline font-label text-label-md tabular-nums whitespace-nowrap">
          {HOTLINE_DISPLAY}
        </span>
      </a>
    </div>
  );
}

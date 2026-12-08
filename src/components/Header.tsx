import { useState } from 'react';
import {
  HOTLINE_DISPLAY,
  HOTLINE_TEL,
  NAV_ITEMS,
  pushGtmEvent,
  WEBSITE_URL,
} from '../data/visaData';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handlePhoneClick = () => {
    pushGtmEvent('phone_click', { channel: 'hotline' });
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant">
      {/* Desktop Header */}
      <div className="hidden md:flex max-w-6xl mx-auto px-gutter-lg py-3 items-center justify-between gap-gutter-md lg:gap-gutter-lg">
        <a
          href={WEBSITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Truy cập trang chủ Visa5S (visa5s.com.vn)"
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-md"
        >
          <img
            src="/assets/aistudio/visa5s-logo.png"
            alt="Visa5S - Hãy đến nơi nào bạn muốn"
            className="h-12 w-auto object-contain shrink-0"
          />
        </a>

        <nav aria-label="Điều hướng chính" className="flex items-center gap-gutter-md lg:gap-gutter-lg">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href={HOTLINE_TEL}
            onClick={handlePhoneClick}
            data-track="phone_click"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              call
            </span>
            <span className="tabular-nums">{HOTLINE_DISPLAY}</span>
          </a>
          <a
            href="#tu-van"
            className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            <span>Nhận tư vấn hồ sơ</span>
          </a>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="flex md:hidden px-page-margin py-2.5 items-center justify-between gap-gutter-sm">
        <a
          href={WEBSITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Truy cập trang chủ Visa5S (visa5s.com.vn)"
          className="flex items-center shrink-0"
        >
          <img
            src="/assets/aistudio/visa5s-logo.png"
            alt="Visa5S - Hãy đến nơi nào bạn muốn"
            className="h-9 w-auto object-contain shrink-0"
          />
        </a>

        <div className="flex items-center gap-gutter-xs shrink-0">
          <a
            href={HOTLINE_TEL}
            onClick={handlePhoneClick}
            data-track="phone_click"
            className="inline-flex items-center gap-1 px-3 py-2 min-h-[40px] rounded-full bg-light-surface-container-low text-light-primary font-label text-label-md whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              call
            </span>
            <span className="tabular-nums">{HOTLINE_DISPLAY}</span>
          </a>
          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label="Mở menu điều hướng"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Điều hướng chính"
          className="md:hidden px-page-margin pb-gutter-md pt-gutter-xs border-t border-light-outline-variant bg-light-surface-container-lowest"
        >
          <ul className="flex flex-col gap-gutter-xs">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mobile-nav-link block py-2.5 font-label text-label-lg text-light-on-surface hover:text-light-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

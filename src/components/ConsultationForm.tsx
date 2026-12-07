import { FormEvent, useEffect, useState } from 'react';
import {
  HOTLINE_DISPLAY,
  HOTLINE_TEL,
  pushGtmEvent,
  VisaNeed,
} from '../data/visaData';

interface ConsultationFormProps {
  selectedNeed: VisaNeed | '';
  onNeedChange: (need: VisaNeed | '') => void;
  prefilledRegion: string;
  onRegionChange: (region: string) => void;
  prefilledNote: string;
  onNoteChange: (note: string) => void;
}

interface FieldErrors {
  hoTen?: boolean;
  soDienThoai?: boolean;
  nhuCau?: boolean;
}

export function ConsultationForm({
  selectedNeed,
  onNeedChange,
  prefilledRegion,
  onRegionChange,
  prefilledNote,
  onNoteChange,
}: ConsultationFormProps) {
  const [hoTen, setHoTen] = useState('');
  const [soDienThoai, setSoDienThoai] = useState('');
  const [tinhThanh, setTinhThanh] = useState('');
  const [ngayDuKien, setNgayDuKien] = useState('');

  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>(
    'idle',
  );
  const [referenceCode, setReferenceCode] = useState<string | null>(null);
  const [hasFiredFormSuccess, setHasFiredFormSuccess] = useState(false);

  useEffect(() => {
    if (selectedNeed) {
      setErrors((prev) => ({ ...prev, nhuCau: false }));
    }
  }, [selectedNeed]);

  const handlePhoneClick = () => {
    pushGtmEvent('phone_click', { channel: 'hotline' });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitStatus('idle');
    setReferenceCode(null);

    const trimmedName = hoTen.trim();
    const normalizedPhone = soDienThoai.replace(/\s+/g, '').trim();
    const nextErrors: FieldErrors = {};

    if (!trimmedName) {
      nextErrors.hoTen = true;
    }
    if (!/^\d{9,11}$/.test(normalizedPhone)) {
      nextErrors.soDienThoai = true;
    }
    if (!selectedNeed) {
      nextErrors.nhuCau = true;
    }

    if (nextErrors.hoTen || nextErrors.soDienThoai || nextErrors.nhuCau) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const win = window as unknown as { __VISA5S_TEST_ENDPOINT__?: string };
      const endpoint = win.__VISA5S_TEST_ENDPOINT__ || '/api/consultations';

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          hoTen: trimmedName,
          soDienThoai: normalizedPhone,
          nhuCau: selectedNeed,
          khuVuc: prefilledRegion,
          tinhThanh: tinhThanh.trim(),
          ngayDuKien,
          ghiChu: prefilledNote.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Server rejected submission');
      }

      const data = (await response.json()) as {
        referenceCode?: string;
        emailStatus?: string;
      };
      setSubmitStatus('success');
      setReferenceCode(data.referenceCode ?? null);

      if (!hasFiredFormSuccess) {
        setHasFiredFormSuccess(true);
        pushGtmEvent('visa_form_success', {
          visa_type: selectedNeed,
          email_status: data.emailStatus || 'queued',
        });
      }

      setHoTen('');
      setSoDienThoai('');
      onNeedChange('');
      onRegionChange('');
      setTinhThanh('');
      setNgayDuKien('');
      onNoteChange('');
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="tu-van"
      className="px-page-margin md:px-0 py-section bg-light-surface-container-low border-t border-light-outline-variant"
    >
      <div className="max-w-4xl mx-auto md:px-gutter-lg">
        <div className="p-gutter-lg md:p-gutter-xl rounded-lg md:rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-mono text-mono-sm text-light-primary">
              08 · Đăng ký tư vấn 1-1
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Nhận tư vấn hồ sơ & báo giá visa Hàn Quốc
            </h2>
            <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
              Chuyên viên sẽ gọi lại xác nhận phương án và chi phí trọn gói. Bạn chưa cần gửi hộ chiếu, căn cước hay sao kê ở bước này.
            </p>
          </div>

          <form
            id="consultation-form"
            noValidate
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md"
          >
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Họ tên <span className="text-light-secondary">*</span>
              </span>
              <input
                id="field-name"
                name="hoTen"
                type="text"
                required
                autoComplete="name"
                value={hoTen}
                onChange={(e) => {
                  setHoTen(e.target.value);
                  if (errors.hoTen) setErrors((p) => ({ ...p, hoTen: false }));
                }}
                aria-invalid={errors.hoTen ? 'true' : undefined}
                placeholder="Ví dụ: Nguyễn Minh Anh"
                className="w-full px-gutter-md py-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none"
              />
              {errors.hoTen && (
                <span
                  id="error-name"
                  className="font-body text-body-sm text-light-error"
                  role="alert"
                >
                  Vui lòng nhập họ tên của bạn.
                </span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Số điện thoại <span className="text-light-secondary">*</span>
              </span>
              <input
                id="field-phone"
                name="soDienThoai"
                type="tel"
                inputMode="numeric"
                required
                autoComplete="tel"
                value={soDienThoai}
                onChange={(e) => {
                  setSoDienThoai(e.target.value);
                  if (errors.soDienThoai) {
                    setErrors((p) => ({ ...p, soDienThoai: false }));
                  }
                }}
                aria-invalid={errors.soDienThoai ? 'true' : undefined}
                placeholder="Ví dụ: 0912345678"
                className="w-full px-gutter-md py-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none"
              />
              {errors.soDienThoai && (
                <span
                  id="error-phone"
                  className="font-body text-body-sm text-light-error"
                  role="alert"
                >
                  Vui lòng nhập số điện thoại hợp lệ (9–11 chữ số).
                </span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Loại visa cần tư vấn <span className="text-light-secondary">*</span>
              </span>
              <select
                id="field-need"
                name="nhuCau"
                required
                value={selectedNeed}
                onChange={(e) => onNeedChange(e.target.value as VisaNeed | '')}
                aria-invalid={errors.nhuCau ? 'true' : undefined}
                className="w-full px-gutter-md py-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none"
              >
                <option value="">Chọn loại visa phù hợp</option>
                <option value="Du lịch tự túc">Du lịch tự túc</option>
                <option value="Công tác">Công tác</option>
                <option value="Thăm thân">Thăm thân</option>
                <option value="Visa 5 năm / 10 năm">Visa 5 năm / 10 năm</option>
                <option value="Visa đoàn">Visa đoàn</option>
              </select>
              {errors.nhuCau && (
                <span
                  id="error-need"
                  className="font-body text-body-sm text-light-error"
                  role="alert"
                >
                  Vui lòng chọn loại visa phù hợp.
                </span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Khu vực nộp hồ sơ (tùy chọn)
              </span>
              <select
                id="field-region"
                name="khuVuc"
                value={prefilledRegion}
                onChange={(e) => onRegionChange(e.target.value)}
                className="w-full px-gutter-md py-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none"
              >
                <option value="">Chọn khu vực (Hà Nội / Đà Nẵng / TP.HCM)</option>
                <option value="Miền Bắc">Miền Bắc (nộp tại Hà Nội)</option>
                <option value="Miền Trung">Miền Trung (nộp tại Đà Nẵng)</option>
                <option value="Miền Nam">Miền Nam (nộp tại TP.HCM)</option>
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Tỉnh/thành đang cư trú (tùy chọn)
              </span>
              <input
                id="field-province"
                name="tinhThanh"
                type="text"
                value={tinhThanh}
                onChange={(e) => setTinhThanh(e.target.value)}
                placeholder="Ví dụ: TP.HCM, Hà Nội, Đà Nẵng..."
                className="w-full px-gutter-md py-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Ngày dự kiến đi (tùy chọn)
              </span>
              <input
                id="field-date"
                name="ngayDuKien"
                type="date"
                value={ngayDuKien}
                onChange={(e) => setNgayDuKien(e.target.value)}
                className="w-full px-gutter-md py-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs md:col-span-2">
              <span className="font-label text-label-md text-light-on-surface">
                Ghi chú tình huống hoặc gói quan tâm (tùy chọn)
              </span>
              <textarea
                id="field-note"
                name="ghiChu"
                rows={3}
                value={prefilledNote}
                onChange={(e) => onNoteChange(e.target.value)}
                placeholder="Ví dụ: Làm tự do, từng nộp hồ sơ trước đây hoặc cần gói xử lý 6 ngày làm việc..."
                className="w-full px-gutter-md py-3 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 outline-none"
              />
            </label>

            {submitStatus === 'success' && (
              <div
                id="form-status-success"
                className="md:col-span-2 p-gutter-md rounded-md bg-success-container text-on-success-container font-body text-body-md"
                role="status"
              >
                Visa5S đã tiếp nhận yêu cầu tư vấn của bạn. Tư vấn viên sẽ liên hệ lại theo số điện thoại đã đăng ký.
                {referenceCode ? (
                  <span className="block mt-1 font-mono text-mono-sm tabular-nums">
                    Mã tiếp nhận: {referenceCode}
                  </span>
                ) : null}
              </div>
            )}

            {submitStatus === 'error' && (
              <div
                id="form-status-error"
                className="md:col-span-2 p-gutter-md rounded-md bg-light-error-container text-light-on-error-container font-body text-body-md"
                role="alert"
              >
                Không thể gửi biểu mẫu trực tuyến lúc này. Vui lòng thử lại hoặc gọi trực tiếp hotline{' '}
                <a
                  href={HOTLINE_TEL}
                  onClick={handlePhoneClick}
                  data-track="phone_click"
                  className="font-semibold underline"
                >
                  {HOTLINE_DISPLAY}
                </a>{' '}
                để được hỗ trợ ngay.
              </div>
            )}

            <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
              <button
                id="submit-consultation-btn"
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg md:px-gutter-xl py-3.5 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap"
              >
                <span id="submit-btn-label" className="font-label text-label-lg">
                  {isSubmitting ? 'Đang gửi yêu cầu...' : 'Gửi yêu cầu tư vấn'}
                </span>
              </button>

              <div className="hidden md:flex flex-wrap items-center gap-gutter-sm">
                <a
                  href={HOTLINE_TEL}
                  onClick={handlePhoneClick}
                  data-track="phone_click"
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    call
                  </span>
                  <span className="tabular-nums">Gọi {HOTLINE_DISPLAY}</span>
                </a>
              </div>
            </div>
          </form>

          {/* Mobile direct contact block */}
          <div
            id="direct-contact-fallback"
            className="md:hidden pt-gutter-sm border-t border-light-outline-variant flex flex-col gap-gutter-sm"
          >
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Cần trao đổi nhanh? Bạn có thể liên hệ trực tiếp qua hotline:
            </p>
            <div className="flex flex-wrap gap-gutter-sm">
              <a
                href={HOTLINE_TEL}
                onClick={handlePhoneClick}
                data-track="phone_click"
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  call
                </span>
                <span className="tabular-nums">Gọi {HOTLINE_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect } from 'react';
import { X, MapPin, Phone, Layers } from 'lucide-react';
import { BRAND } from '../data/brand';
import { BrandLogo } from './BrandLogo';
import { useStore } from '../context/StoreContext';

export function PreviewInfoModal() {
  const { isPreviewInfoOpen, setIsPreviewInfoOpen } = useStore();

  useEffect(() => {
    if (!isPreviewInfoOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsPreviewInfoOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isPreviewInfoOpen, setIsPreviewInfoOpen]);

  if (!isPreviewInfoOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`معرفی ${BRAND.persianName}`}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => setIsPreviewInfoOpen(false)}
    >
      <div
        className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-[var(--brand-surface)] text-[var(--brand-text)] rounded-3xl shadow-2xl border border-[var(--brand-border)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-5 bg-[var(--brand-dark)] text-white flex items-center justify-between gap-2 sticky top-0 z-10">
          <BrandLogo tone="light" />
          <button
            type="button"
            onClick={() => setIsPreviewInfoOpen(false)}
            aria-label="بستن پنجره"
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="rounded-2xl overflow-hidden border border-[var(--brand-border)] shadow-xs bg-[#FAF7F2]">
            <img
              src={BRAND.cardImage}
              alt={`کارت معرفی ${BRAND.persianName}`}
              className="w-full h-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>

          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            {BRAND.description}
          </p>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-[var(--brand-surface-alt)]">
              <MapPin className="w-4 h-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[var(--brand-text)]">نشانی مرکز پخش</p>
                <p className="text-[var(--brand-muted)] mt-0.5 leading-relaxed">
                  {BRAND.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-[var(--brand-surface-alt)]">
              <Phone className="w-4 h-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[var(--brand-text)]">شماره تماس ثبت‌شده در کارت</p>
                <p className="text-[var(--brand-muted)] mt-0.5 tabular-nums" dir="ltr">
                  {BRAND.phones}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-[var(--brand-surface-alt)]">
              <Layers className="w-4 h-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[var(--brand-text)]">محدوده پیش‌نمایش کاتالوگ</p>
                <p className="text-[var(--brand-muted)] mt-0.5 leading-relaxed">
                  {BRAND.previewNotice} درگاه پرداخت آنلاین در این نسخه فعال نیست و اقلام انتخاب‌شده با شناسه اختصاصی در مرورگر شما ذخیره می‌شوند.
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsPreviewInfoOpen(false)}
            className="w-full py-2.5 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-xs font-bold transition-colors cursor-pointer"
          >
            بستن و ادامه بازدید
          </button>
        </div>
      </div>
    </div>
  );
}

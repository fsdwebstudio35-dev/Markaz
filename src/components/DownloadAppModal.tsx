import React from 'react';

interface DownloadAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DownloadAppModal: React.FC<DownloadAppModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1200] flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[460px] rounded-2xl bg-white p-6 shadow-2xl border border-[#EAECF0]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#EAECF0] text-[#475467] hover:text-[#070A56] cursor-pointer"
        >
          ✕
        </button>

        <img src="/markaz/logo.png" alt="Markaz" className="h-8 w-auto" />
        <h2 className="mt-3 text-[21px] font-extrabold text-[#070A56]">
          Get the Markaz App on Android
        </h2>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#475467]">
          Shop 150,000+ wholesale products or start your zero-investment reselling business across Pakistan.
        </p>

        <ul className="mt-4 space-y-2 text-[13px] text-[#475467]">
          <li className="flex items-center gap-2">
            <span className="text-[#02BC87] font-bold">✓</span> Cash on Delivery across Pakistan
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[#02BC87] font-bold">✓</span> 7-day easy returns & buyer protection
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[#02BC87] font-bold">✓</span> Reseller payouts via JazzCash, EasyPaisa & Bank
          </li>
        </ul>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <a
            href="https://play.google.com/store/apps/details?id=com.markaz.app&hl=en"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="flex-1 text-center rounded-full bg-[#92d951] px-5 py-3 text-[14px] font-bold text-[#070A56] hover:bg-[#aae571]"
          >
            Open Google Play Store →
          </a>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#D0D5DD] px-5 py-3 text-[14px] font-semibold text-[#475467] hover:text-[#070A56] cursor-pointer"
          >
            Continue on Web
          </button>
        </div>
      </div>
    </div>
  );
};

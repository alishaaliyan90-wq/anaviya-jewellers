import { X } from 'lucide-react';
import { FREE_DELIVERY_THRESHOLD_PKR } from '../data/catalog';
import { formatPkr } from '../utils/currency';

interface AnnouncementBarProps {
  visible: boolean;
  onDismiss: () => void;
}

export function AnnouncementBar({ visible, onDismiss }: AnnouncementBarProps) {
  if (!visible) {
    return null;
  }

  return (
    <div
      className="relative flex h-9 items-center justify-center bg-[#2B1B12] px-10 text-center text-[11px] font-medium tracking-[0.04em] text-[#F2E6D0] sm:text-xs"
      role="region"
      aria-label="Store announcement"
    >
      <p className="truncate whitespace-nowrap">
        Free Delivery across Pakistan on orders over {formatPkr(FREE_DELIVERY_THRESHOLD_PKR)}
        <span className="mx-2 hidden text-[#C9A45C] sm:inline" aria-hidden="true">
          ·
        </span>
        <span className="hidden sm:inline">Cash on Delivery Available</span>
      </p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss announcement"
        className="absolute right-2 flex h-7 w-7 items-center justify-center rounded-sm text-[#D8C5A8] transition-colors hover:text-[#FFFFFF] sm:right-4"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

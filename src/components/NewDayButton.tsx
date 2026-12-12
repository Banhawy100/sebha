import React from 'react';
import { RotateCcw, Sunrise } from 'lucide-react';

interface NewDayButtonProps {
  onResetAll: () => void;
  totalCounts: number;
}

export const NewDayButton: React.FC<NewDayButtonProps> = ({ onResetAll }) => {
  return (
    <div className="w-full max-w-[240px] mx-auto my-0.5 flex justify-center shrink-0">
      <button
        id="new-day-reset-btn"
        type="button"
        onClick={onResetAll}
        className="group relative w-full py-1 px-2.5 rounded-lg bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-600 active:scale-95 text-white font-bold text-[10.5px] shadow-[0_2px_8px_rgba(220,38,38,0.3),inset_0_1px_1px_rgba(255,255,255,0.25)] border border-red-400/40 transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer select-none touch-manipulation"
        title="تصفير كافة العدادات لبدء يوم جديد"
      >
        {/* Subtle glow border */}
        <span className="absolute inset-0 rounded-lg bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

        <Sunrise className="w-3.5 h-3.5 text-amber-200 transition-transform group-hover:scale-110 pointer-events-none" />
        <span className="tracking-normal font-['Cairo',sans-serif] pointer-events-none leading-none">
          يوم جديد (تصفير العدادات)
        </span>
        <RotateCcw className="w-3 h-3 text-red-200 opacity-80 group-hover:rotate-180 transition-transform duration-500 pointer-events-none" />
      </button>
    </div>
  );
};

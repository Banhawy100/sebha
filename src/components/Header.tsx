import React from 'react';
import { Volume2, VolumeX, Hash, Sparkles } from 'lucide-react';
import { getArabicDates } from '../utils/date';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  vibrateEnabled?: boolean;
  onToggleVibrate?: () => void;
  useArabicIndic: boolean;
  onToggleNumerals: () => void;
  totalAllDhikr: number;
}

export const Header: React.FC<HeaderProps> = ({
  soundEnabled,
  onToggleSound,
  useArabicIndic,
  onToggleNumerals,
}) => {
  const { hijri, gregorian } = getArabicDates();

  return (
    <header className="w-full max-w-[360px] mx-auto pt-0.5 pb-0.5 px-1 flex flex-col items-center select-none shrink-0">
      {/* Top Controls Bar */}
      <div className="w-full flex items-center justify-between text-xs text-amber-200/80 mb-0.5 bg-stone-900/85 backdrop-blur-md px-2.5 py-1 rounded-lg border border-amber-500/20 shadow-sm">
        {/* Date Display */}
        <div className="flex flex-col items-start leading-tight">
          <span className="font-bold text-amber-300 flex items-center gap-1 text-[10px]">
            <Sparkles className="w-2.5 h-2.5 text-amber-400" />
            {hijri}
          </span>
          <span className="text-stone-400 text-[9px]">{gregorian}</span>
        </div>

        {/* Quick Utilities */}
        <div className="flex items-center gap-1">
          <PWAInstallButton />

          {/* Sound Toggle */}
          <button
            id="sound-toggle-btn"
            onClick={onToggleSound}
            title={soundEnabled ? 'كتم الصوت' : 'تفعيل صوت النقرة'}
            className={`p-1 rounded-md border transition-all ${
              soundEnabled
                ? 'bg-emerald-900/50 border-emerald-500/40 text-emerald-300'
                : 'bg-stone-800/50 border-stone-700/50 text-stone-500'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-3 h-3" /> : <VolumeX className="w-3 h-3" />}
          </button>

          {/* Numerals Format Toggle */}
          <button
            id="numerals-toggle-btn"
            onClick={onToggleNumerals}
            title={useArabicIndic ? 'الأرقام الإنجليزية' : 'الأرقام العربية المشرفة'}
            className={`px-1.5 py-0.5 rounded-md border text-[10px] font-bold transition-all flex items-center gap-0.5 ${
              useArabicIndic
                ? 'bg-amber-900/40 border-amber-500/40 text-amber-300'
                : 'bg-stone-800/50 border-stone-700/50 text-stone-300'
            }`}
          >
            <Hash className="w-2.5 h-2.5 opacity-70" />
            <span>{useArabicIndic ? '١٢٣' : '123'}</span>
          </button>
        </div>
      </div>

      {/* Islamic Calligraphic Title with brand logo emblem */}
      <div className="flex items-center justify-center gap-2 my-0.5">
        <div className="relative w-8 h-8 rounded-full p-0.5 bg-gradient-to-tr from-amber-500 via-yellow-300 to-amber-600 shadow-md shrink-0">
          <img
            src="/splash_logo.jpg"
            alt="شعار السبحة"
            referrerPolicy="no-referrer"
            className="w-full h-full rounded-full object-cover"
          />
        </div>
        <div className="text-right flex flex-col justify-center">
          <h1 className="text-sm sm:text-base font-bold font-['Amiri',serif] tracking-normal text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-100 drop-shadow-sm leading-tight">
            السبحة الإلكترونية المباركة
          </h1>
          <p className="text-[9.5px] text-amber-400/90 font-['Amiri',serif] leading-tight mt-0.5">
            «أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ»
          </p>
        </div>
      </div>
    </header>
  );
};

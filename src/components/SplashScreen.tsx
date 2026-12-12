import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [fadeOut, setFadeOut] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    // Quick, responsive progress animation over 1.6 seconds
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 70);

    // Auto-dismiss after fast intro (~1.7s)
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => {
        onFinish();
      }, 450); // allow fade transition to finish
    }, 1700);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onFinish]);

  // Fast skip if tapped/clicked
  const handleSkip = () => {
    setFadeOut(true);
    setTimeout(() => {
      onFinish();
    }, 300);
  };

  return (
    <div
      onClick={handleSkip}
      className={`fixed inset-0 z-50 w-full h-[100dvh] bg-gradient-to-b from-[#02130e] via-[#042018] to-stone-950 flex flex-col items-center justify-between p-6 select-none cursor-pointer overflow-hidden transition-all duration-500 ease-out ${
        fadeOut ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Bismillah */}
      <div className="w-full pt-4 text-center z-10">
        <p className="font-['Amiri',serif] text-sm sm:text-base text-amber-200/90 tracking-wide drop-shadow-sm">
          بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
        </p>
      </div>

      {/* Central Hero Logo with Golden Beaded Aura */}
      <div className="flex flex-col items-center justify-center z-10 my-auto text-center">
        <div className="relative group">
          {/* Outer glowing pulsing halo */}
          <div className="absolute -inset-3 rounded-full bg-gradient-to-r from-amber-500/30 via-emerald-500/30 to-amber-500/30 blur-md animate-pulse" />
          
          {/* Golden beaded border ring */}
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full p-1 bg-gradient-to-tr from-amber-500 via-yellow-300 to-amber-600 shadow-[0_0_30px_rgba(245,158,11,0.35)]">
            <div className="w-full h-full rounded-full overflow-hidden bg-stone-900 border-2 border-amber-300/60 shadow-inner">
              <img
                src="/splash_logo.jpg"
                alt="لوجو السبحة الإلكترونية"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>

        {/* Title & Subtitle Calligraphy */}
        <div className="mt-4 flex flex-col items-center">
          <h2 className="font-['Amiri',serif] text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-yellow-300 to-amber-200 drop-shadow-md leading-normal">
            سُبْحَة
          </h2>
          <p className="text-xs sm:text-sm text-emerald-300/90 font-medium tracking-wide mt-0.5 flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>برنامج التسبيح الرقمي المبارك</span>
            <Sparkles className="w-3 h-3 text-amber-400" />
          </p>
        </div>
      </div>

      {/* Bottom Loading Progress & Tap to Skip */}
      <div className="w-full max-w-xs flex flex-col items-center gap-2 pb-6 z-10">
        {/* Progress track */}
        <div className="w-full bg-stone-900/80 border border-stone-800 h-1.5 rounded-full overflow-hidden p-0.5 shadow-inner">
          <div
            className="bg-gradient-to-r from-emerald-500 via-amber-400 to-yellow-300 h-full rounded-full transition-all duration-100 ease-out shadow-[0_0_8px_rgba(245,158,11,0.5)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Quick start caption */}
        <span className="text-[10.5px] text-amber-200/70 font-['Cairo',sans-serif] tracking-wider animate-pulse">
          جارٍ التحضير • انقر للبدء فوراً
        </span>
      </div>
    </div>
  );
};

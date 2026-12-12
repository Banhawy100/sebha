import React from 'react';

interface SebhaButtonProps {
  onTap: () => void;
  count: number;
}

export const SebhaButton: React.FC<SebhaButtonProps> = ({ onTap }) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    onTap();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      onTap();
    }
  };

  return (
    <div className="relative my-0.5 flex items-center justify-center shrink-0">
      {/* Outer subtle decorative pulsating ring */}
      <div className="absolute w-[98px] h-[98px] sm:w-[108px] sm:h-[108px] rounded-full border border-amber-500/20 animate-pulse pointer-events-none" />
      
      {/* Golden beaded orbit ring */}
      <div className="absolute w-[90px] h-[90px] sm:w-[100px] sm:h-[100px] rounded-full border-2 border-dashed border-amber-400/30 pointer-events-none" />

      {/* Main Round Colored Button - Mobile optimized size */}
      <button
        id="main-sebha-round-btn"
        type="button"
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className="relative w-[82px] h-[82px] sm:w-[92px] sm:h-[92px] rounded-full p-1 focus:outline-none focus:ring-2 focus:ring-amber-400/40 select-none cursor-pointer transform active:scale-95 transition-transform duration-75 ease-out shadow-[0_6px_16px_rgba(4,120,87,0.4),0_3px_8px_rgba(0,0,0,0.6)] active:shadow-[0_2px_6px_rgba(4,120,87,0.6)] touch-manipulation"
        aria-label="تسبيح"
      >
        {/* Layer 1: Outer Golden Beveled Rim */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-600 via-amber-300 to-yellow-500 p-0.5 shadow-inner pointer-events-none">
          <div className="w-full h-full rounded-full bg-stone-900 flex items-center justify-center p-0.5">
            
            {/* Layer 2: Rich Emerald Jewel Sphere */}
            <div className="w-full h-full rounded-full bg-gradient-to-b from-emerald-500 via-emerald-600 to-teal-900 relative overflow-hidden flex flex-col items-center justify-center shadow-[inset_0_4px_10px_rgba(255,255,255,0.35),inset_0_-4px_10px_rgba(0,0,0,0.7)] border border-emerald-400/40">
              
              {/* Glossy highlight reflection */}
              <div className="absolute top-0.5 left-1/4 right-1/4 h-3.5 bg-gradient-to-b from-white/35 to-transparent rounded-full blur-[0.5px] pointer-events-none" />

              {/* Islamic Calligraphic Heart of Button */}
              <div className="relative z-10 flex flex-col items-center justify-center text-center">
                <span className="font-['Amiri',serif] text-xl sm:text-2xl font-bold text-amber-100 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] leading-tight">
                  سَبِّحْ
                </span>
                <span className="text-[8.5px] sm:text-[9.5px] font-semibold text-emerald-100/90 tracking-normal mt-0.5 leading-none">
                  اضغط للتسبيح
                </span>
              </div>

              {/* Concentric Islamic Star motif in center */}
              <div className="absolute inset-0 flex items-center justify-center opacity-15 pointer-events-none">
                <svg className="w-12 h-12 text-amber-200" viewBox="0 0 100 100" fill="currentColor">
                  <polygon points="50,15 58,35 80,35 62,49 69,70 50,57 31,70 38,49 20,35 42,35" />
                </svg>
              </div>
            </div>

          </div>
        </div>
      </button>
    </div>
  );
};


/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { IslamicBackground } from './components/IslamicBackground';
import { Header } from './components/Header';
import { MainCounter } from './components/MainCounter';
import { SebhaButton } from './components/SebhaButton';
import { NewDayButton } from './components/NewDayButton';
import { DhikrCards } from './components/DhikrCards';
import { SplashScreen } from './components/SplashScreen';
import { OfflineIndicator } from './components/OfflineIndicator';
import { playBeadSound, playChimeSound, warmupAudio } from './utils/audio';
import { CheckCircle2 } from 'lucide-react';

const STORAGE_KEY = 'islamic_sebha_state_v1';

export default function App() {
  const [showSplash, setShowSplash] = useState<boolean>(true);

  // Counters state
  const [mainCount, setMainCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return typeof parsed.mainCount === 'number' ? parsed.mainCount : 0;
      }
    } catch {}
    return 0;
  });

  const [alhamdulillahCount, setAlhamdulillahCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return typeof parsed.alhamdulillahCount === 'number' ? parsed.alhamdulillahCount : 0;
      }
    } catch {}
    return 0;
  });

  const [allahuakbarCount, setAllahuakbarCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return typeof parsed.allahuakbarCount === 'number' ? parsed.allahuakbarCount : 0;
      }
    } catch {}
    return 0;
  });

  const [subhanallahCount, setSubhanallahCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return typeof parsed.subhanallahCount === 'number' ? parsed.subhanallahCount : 0;
      }
    } catch {}
    return 0;
  });

  // Settings state
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [vibrateEnabled, setVibrateEnabled] = useState<boolean>(true);
  const [useArabicIndic, setUseArabicIndic] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Keep refs for instant audio/vibration access without closure latency
  const soundRef = useRef(soundEnabled);
  soundRef.current = soundEnabled;
  const vibrateRef = useRef(vibrateEnabled);
  vibrateRef.current = vibrateEnabled;

  // Debounced save to localStorage so high-frequency taps never freeze the main thread
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            mainCount,
            alhamdulillahCount,
            allahuakbarCount,
            subhanallahCount,
          })
        );
      } catch (e) {
        console.error('Failed to save to localStorage', e);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [mainCount, alhamdulillahCount, allahuakbarCount, subhanallahCount]);

  // Haptic feedback & sound trigger (Safe against iframe permission restrictions)
  const triggerFeedback = useCallback((targetCount?: number) => {
    try {
      if (soundRef.current) {
        if (targetCount && targetCount > 0 && targetCount % 33 === 0) {
          playChimeSound();
        } else {
          playBeadSound();
        }
      }
    } catch (e) {
      console.warn('Audio feedback failed safely', e);
    }

    try {
      if (vibrateRef.current && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        if (targetCount && targetCount > 0 && targetCount % 33 === 0) {
          navigator.vibrate([35, 45, 35]);
        } else {
          navigator.vibrate(15);
        }
      }
    } catch {
      // Ignored: iframe security policy may restrict navigator.vibrate
    }
  }, []);

  // 1. Central round button click - 100% reliable state update
  const handleTapMainSebha = useCallback(() => {
    setMainCount((prev) => prev + 1);
    triggerFeedback();
  }, [triggerFeedback]);

  // 2. Dhikr cards tap - 100% reliable state update
  const handleTapDhikr = useCallback(
    (type: 'alhamdulillah' | 'allahuakbar' | 'subhanallah') => {
      if (type === 'alhamdulillah') {
        setAlhamdulillahCount((prev) => prev + 1);
      } else if (type === 'allahuakbar') {
        setAllahuakbarCount((prev) => prev + 1);
      } else if (type === 'subhanallah') {
        setSubhanallahCount((prev) => prev + 1);
      }
      triggerFeedback();
    },
    [triggerFeedback]
  );

  // Global keyboard shortcut for rapid tasbih with Spacebar
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        handleTapMainSebha();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleTapMainSebha]);

  // 3. Red "يوم جديد" button click -> resets all counters
  const handleResetAll = () => {
    setMainCount(0);
    setAlhamdulillahCount(0);
    setAllahuakbarCount(0);
    setSubhanallahCount(0);

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          mainCount: 0,
          alhamdulillahCount: 0,
          allahuakbarCount: 0,
          subhanallahCount: 0,
        })
      );
    } catch {}

    try {
      if (soundRef.current) {
        playChimeSound();
      }
    } catch {}

    try {
      if (vibrateRef.current && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate([50, 30, 50]);
      }
    } catch {}

    setToastMessage('تم تصفير جميع العدادات ليوم جديد مبارك');
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };


  const totalAllDhikr = mainCount + alhamdulillahCount + allahuakbarCount + subhanallahCount;

  return (
    <div className="fixed inset-0 w-full h-[100dvh] bg-stone-950 text-stone-100 flex flex-col justify-between selection:bg-emerald-600 selection:text-white overflow-hidden select-none">
      <IslamicBackground />

      {/* Main Container - Engineered specifically for mobile screens */}
      <main className="w-full max-w-[390px] mx-auto px-2 pt-1 pb-1 sm:pt-2 sm:pb-2 flex flex-col items-center justify-between flex-1 min-h-0 overflow-hidden">
        {/* Header with Title, Date, Sound Controls */}
        <Header
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((prev) => !prev)}
          useArabicIndic={useArabicIndic}
          onToggleNumerals={() => setUseArabicIndic((prev) => !prev)}
          totalAllDhikr={totalAllDhikr}
        />

        {/* Counter Above Central Round Button - Displays the sum of all counters */}
        <MainCounter
          totalCount={totalAllDhikr}
          mainCount={mainCount}
          alhamdulillahCount={alhamdulillahCount}
          allahuakbarCount={allahuakbarCount}
          subhanallahCount={subhanallahCount}
          useArabicIndic={useArabicIndic}
        />

        {/* Central Round Colored Button */}
        <SebhaButton onTap={handleTapMainSebha} count={mainCount} />

        {/* Rectangular Red "يوم جديد" Button */}
        <NewDayButton onResetAll={handleResetAll} totalCounts={totalAllDhikr} />

        {/* 3 Rectangles: الحمد لله، الله أكبر، سبحان الله with Ascending Counters */}
        <DhikrCards
          alhamdulillahCount={alhamdulillahCount}
          allahuakbarCount={allahuakbarCount}
          subhanallahCount={subhanallahCount}
          onTapDhikr={handleTapDhikr}
          useArabicIndic={useArabicIndic}
        />

        {/* Islamic Footer & Inspiration */}
        <div className="w-full pt-0.5 text-center shrink-0">
          <p className="text-[8.5px] text-stone-400 font-['Amiri',serif] tracking-normal leading-normal">
            «مَثَلُ الَّذِي يَذْكُرُ رَبَّهُ وَالَّذِي لا يَذْكُرُ رَبَّهُ مَثَلُ الحَيِّ وَالمَيِّتِ» • تقبل الله طاعاتكم
          </p>
        </div>
      </main>

      {/* Toast Notification for New Day Reset */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-emerald-900 border border-emerald-400/50 text-white px-5 py-2.5 rounded-2xl shadow-2xl flex items-center gap-2 text-sm font-semibold animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Offline Status Indicator (visible only when offline) */}
      <OfflineIndicator />

      {/* Fast Welcome & Brand Intro Splash Screen */}
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
    </div>
  );
}

import React, {useState} from 'react';
import {Download, Share, X} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        id="pwa-install-btn"
        type="button"
        onClick={install}
        title="تثبيت التطبيق على الشاشة الرئيسية للعمل بدون إنترنت"
        className="px-1.5 py-0.5 rounded-md border bg-emerald-900/60 border-emerald-500/40 text-emerald-200 hover:bg-emerald-800/70 text-[10px] font-bold transition-all flex items-center gap-0.5"
      >
        <Download className="w-2.5 h-2.5" />
        <span>تثبيت</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          id="pwa-ios-install-btn"
          type="button"
          onClick={() => setShowIOSGuide(true)}
          title="تثبيت التطبيق على الآيفون والآيباد"
          className="px-1.5 py-0.5 rounded-md border bg-emerald-900/60 border-emerald-500/40 text-emerald-200 hover:bg-emerald-800/70 text-[10px] font-bold transition-all flex items-center gap-0.5"
        >
          <Download className="w-2.5 h-2.5" />
          <span>تثبيت</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
            <div className="w-full max-w-xs rounded-2xl bg-stone-900 border border-amber-500/30 p-5 shadow-2xl text-right">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-bold text-amber-300 font-['Cairo',sans-serif]">
                  تثبيت التطبيق على جهازك
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="p-1 rounded-lg text-stone-400 hover:text-stone-200 hover:bg-stone-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-2.5 text-xs text-stone-200 leading-relaxed">
                <p className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-900/70 border border-emerald-500/40 text-emerald-300 flex items-center justify-center font-bold shrink-0">
                    1
                  </span>
                  <span>
                    اضغط على زر المشاركة <Share className="inline w-3.5 h-3.5 text-amber-300 mx-0.5" /> في شريط متصفح Safari.
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-900/70 border border-emerald-500/40 text-emerald-300 flex items-center justify-center font-bold shrink-0">
                    2
                  </span>
                  <span>اختر «إضافة إلى الشاشة الرئيسية» (Add to Home Screen).</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full rounded-xl bg-emerald-700 hover:bg-emerald-600 py-2 text-xs font-bold text-white transition"
              >
                حسناً
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

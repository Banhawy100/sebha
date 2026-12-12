import React from 'react';
import { motion } from 'motion/react';
import { AlertCircle, RotateCcw, X } from 'lucide-react';

interface ResetConfirmModalProps {
  totalCount: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ResetConfirmModal: React.FC<ResetConfirmModalProps> = ({
  totalCount,
  onConfirm,
  onCancel,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-sm bg-stone-900 border border-amber-500/30 rounded-3xl p-6 shadow-2xl text-center relative overflow-hidden"
      >
        {/* Subtle top decoration */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-500 via-amber-400 to-red-500" />

        <button
          onClick={onCancel}
          className="absolute top-4 left-4 p-1 text-stone-400 hover:text-stone-200 rounded-full bg-stone-800/60"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-12 h-12 mx-auto rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 mb-3 mt-1">
          <AlertCircle className="w-6 h-6" />
        </div>

        <h3 className="text-xl font-bold text-amber-200 font-['Amiri',serif] mb-2">
          بدء يوم جديد؟
        </h3>

        <p className="text-sm text-stone-300 mb-2 leading-relaxed">
          هل تريد تصفير جميع العدادات (السبحة الرئيسية والـ ٣ أذكار) لبدء يوم جديد؟
        </p>

        <p className="text-xs text-amber-400/90 font-mono bg-stone-950/60 py-1.5 px-3 rounded-lg border border-amber-500/10 mb-5">
          مجموع تسبيحاتك الحالية: {totalCount.toLocaleString('ar-EG')} تسبيحة
        </p>

        <div className="flex items-center gap-3">
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>نعم، تصفير العدادات</span>
          </button>
          <button
            onClick={onCancel}
            className="flex-1 py-2.5 px-4 bg-stone-800 hover:bg-stone-700 text-stone-200 font-medium rounded-xl transition-colors"
          >
            إلغاء
          </button>
        </div>
      </motion.div>
    </div>
  );
};

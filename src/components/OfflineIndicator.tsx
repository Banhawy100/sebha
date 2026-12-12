import React from 'react';
import {WifiOff} from 'lucide-react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5 rounded-full bg-stone-900/95 border border-amber-500/40 px-3 py-1 text-[10px] font-semibold text-amber-200 shadow-lg backdrop-blur-md whitespace-nowrap pointer-events-none">
      <WifiOff className="w-3 h-3 text-amber-400" />
      <span>وضع عدم الاتصال — البيانات محفوظة محلياً</span>
    </div>
  );
};

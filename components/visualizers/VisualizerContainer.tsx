'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

interface VisualizerContainerProps {
  label?: string;
  children: ReactNode;
  isFullScreen?: boolean;
}

export const VisualizerContainer = ({ label, children, isFullScreen = false }: VisualizerContainerProps) => (
  <div className="w-full h-full bg-slate-900 flex flex-col items-center justify-center relative overflow-hidden select-none">
    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
    {label && (
      <div className={cn(
        "absolute top-4 left-4 text-slate-500 font-mono z-10 transition-all",
        isFullScreen ? "text-lg" : "text-xs"
      )}>
        {label}
      </div>
    )}
    <div className={cn(
      "transition-all duration-500 ease-in-out w-full h-full",
      isFullScreen ? "p-12" : "p-4"
    )}>
      {children}
    </div>
  </div>
);

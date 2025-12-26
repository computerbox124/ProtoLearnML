import { ReactNode } from 'react';

interface SvgFrameProps {
  children: ReactNode;
}

export const SvgFrame = ({ children }: SvgFrameProps) => (
  <svg viewBox="0 0 400 300" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    {children}
  </svg>
);

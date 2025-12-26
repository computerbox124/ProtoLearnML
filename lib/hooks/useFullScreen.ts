'use client';

import { useState, useEffect, useRef } from 'react';

export const useFullScreen = () => {
  const [isFullScreen, setIsFullScreen] = useState(false);
  const elementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleChange = () => {
      setIsFullScreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleChange);
    return () => document.removeEventListener('fullscreenchange', handleChange);
  }, []);

  const enterFullScreen = async () => {
    if (elementRef.current) {
      try {
        if (elementRef.current.requestFullscreen) {
          await elementRef.current.requestFullscreen();
        }
      } catch (e) {
        console.error('Failed to enter fullscreen:', e);
      }
    }
  };

  const exitFullScreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch (e) {
      console.error('Failed to exit fullscreen:', e);
    }
  };

  const toggleFullScreen = () => {
    if (isFullScreen) {
      exitFullScreen();
    } else {
      enterFullScreen();
    }
  };

  return {
    isFullScreen,
    elementRef,
    enterFullScreen,
    exitFullScreen,
    toggleFullScreen,
  };
};

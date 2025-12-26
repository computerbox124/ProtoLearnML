'use client';

import { useState, useEffect, useRef } from 'react';
import { Play, Pause, Maximize, Minimize } from 'lucide-react';
import { Visualizer } from '@/components/visualizers';
import { parseDurationToSeconds, formatSeconds } from '@/lib/utils/time';
import { useFullScreen } from '@/lib/hooks/useFullScreen';
import { useCheckpoints } from '@/lib/hooks/useCheckpoints';
import type { Lesson } from '@/types';
import { CheckpointModal } from './CheckpointModal';

interface VideoPlayerProps {
  lesson: Lesson;
}

export const VideoPlayer = ({ lesson }: VideoPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const { isFullScreen, elementRef, toggleFullScreen } = useFullScreen();
  const { activeCheckpoint, shouldPause, completeCheckpoint, retryCheckpoint } = useCheckpoints(lesson, progress, isPlaying);

  // Combine refs
  useEffect(() => {
    if (containerRef.current) {
      (elementRef as React.MutableRefObject<HTMLElement | null>).current = containerRef.current;
    }
  }, [elementRef]);

  useEffect(() => {
    setIsPlaying(false);
    setProgress(0);
  }, [lesson.id]);

  // Pause when checkpoint is triggered
  useEffect(() => {
    if (shouldPause) {
      setIsPlaying(false);
    }
  }, [shouldPause]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && !shouldPause) {
      interval = setInterval(() => {
        setProgress(p => (p >= 100 ? 100 : p + (0.1 * speed)));
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isPlaying, speed, shouldPause]);

  const captionText = lesson.captions[Math.min(Math.floor((progress / 100) * lesson.captions.length), lesson.captions.length - 1)] || "Watch the visualization...";
  const totalSec = parseDurationToSeconds(lesson.duration);

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const newProgress = ((e.clientX - rect.left) / rect.width) * 100;
    setProgress(Math.max(0, Math.min(100, newProgress)));
  };

  const handleCheckpointComplete = () => {
    if (activeCheckpoint) {
      completeCheckpoint(activeCheckpoint.id);
      setIsPlaying(true);
    }
  };

  const handleCheckpointRetry = () => {
    retryCheckpoint();
  };

  const handleRewatch = () => {
    if (activeCheckpoint) {
      setProgress(activeCheckpoint.timestamp);
      retryCheckpoint();
    }
  };

  return (
    <>
      <div
        ref={containerRef}
        className={`w-full bg-black rounded-xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col group ${
          isFullScreen ? 'fixed inset-0 z-50' : 'aspect-video'
        }`}
      >
        <div className="flex-1 bg-slate-900 relative overflow-hidden">
          <Visualizer
            type={lesson.videoType}
            progress={progress}
            isPlaying={isPlaying}
            isFullScreen={isFullScreen}
          />
          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <button
                onClick={() => setIsPlaying(true)}
                className="p-4 bg-blue-600 rounded-full text-white shadow-lg hover:scale-110 transition touch-manipulation min-w-[44px] min-h-[44px]"
                aria-label="Play"
              >
                <Play size={32} fill="white" />
              </button>
            </div>
          )}
        </div>

        <div className="bg-slate-900 p-4 border-t border-slate-800 text-center min-h-[60px] flex items-center justify-center">
          <p className="text-slate-200 font-medium text-sm md:text-base">{captionText}</p>
        </div>

        <div className="bg-slate-950 p-2">
          <div
            className="h-1.5 bg-slate-800 cursor-pointer mb-2 relative touch-manipulation"
            onClick={handleProgressClick}
          >
            <div className="h-full bg-blue-500 relative" style={{ width: `${progress}%` }}>
              <div className="absolute right-0 -top-1 w-3 h-3 bg-white rounded-full shadow" />
            </div>
            {lesson.checkpoints?.map(cp => (
              <div
                key={cp.id}
                className="absolute top-0 w-1 h-full bg-yellow-500"
                style={{ left: `${cp.timestamp}%` }}
              />
            ))}
          </div>
          <div className="flex justify-between items-center px-2">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="text-white hover:text-blue-400 touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
              </button>
              <span className="text-xs font-mono text-slate-400">
                {formatSeconds((progress / 100) * totalSec)} / {lesson.duration}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSpeed(s => (s === 2 ? 0.5 : s * 2))}
                className="text-xs font-mono text-slate-400 hover:text-white w-12 text-right touch-manipulation min-h-[44px]"
              >
                {speed}x
              </button>
              <button
                onClick={toggleFullScreen}
                className="text-slate-400 hover:text-white touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label={isFullScreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              >
                {isFullScreen ? <Minimize size={18} /> : <Maximize size={18} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {activeCheckpoint && shouldPause && (
        <CheckpointModal
          checkpoint={activeCheckpoint}
          onComplete={handleCheckpointComplete}
          onRetry={handleCheckpointRetry}
          onRewatch={handleRewatch}
        />
      )}
    </>
  );
};

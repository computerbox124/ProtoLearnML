'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import type { Checkpoint, Lesson } from '@/types';

interface CheckpointState {
  active: Checkpoint | null;
  completed: Set<string>;
  failed: Set<string>;
}

export const useCheckpoints = (lesson: Lesson | null, progress: number, isPlaying: boolean) => {
  const [checkpointState, setCheckpointState] = useState<CheckpointState>({
    active: null,
    completed: new Set(),
    failed: new Set(),
  });
  const [shouldPause, setShouldPause] = useState(false);
  const stateRef = useRef(checkpointState);
  stateRef.current = checkpointState;

  // Load completed checkpoints from localStorage on mount
  useEffect(() => {
    if (!lesson) return;
    const stored = localStorage.getItem(`checkpoint-${lesson.id}`);
    if (stored) {
      try {
        const data = JSON.parse(stored);
        setCheckpointState(prev => ({
          ...prev,
          completed: new Set(data.completed || []),
          failed: new Set(data.failed || []),
        }));
      } catch (e) {
        console.error('Failed to load checkpoint state:', e);
      }
    }
  }, [lesson?.id]);

  // Check for checkpoints at current progress
  useEffect(() => {
    if (!lesson || !isPlaying || !lesson.checkpoints || stateRef.current.active) return;

    const activeCheckpoint = lesson.checkpoints.find(cp => {
      const threshold = 1; // 1% threshold
      return Math.abs(cp.timestamp - progress) < threshold && 
             !stateRef.current.completed.has(cp.id);
    });

    if (activeCheckpoint) {
      setCheckpointState(prev => ({ ...prev, active: activeCheckpoint }));
      setShouldPause(true);
    }
  }, [lesson, progress, isPlaying]);

  const completeCheckpoint = useCallback((checkpointId: string) => {
    setCheckpointState(prev => ({
      ...prev,
      active: null,
      completed: new Set([...prev.completed, checkpointId]),
      failed: new Set(Array.from(prev.failed).filter(id => id !== checkpointId)),
    }));
    setShouldPause(false);
    
    // Store in localStorage
    const stored = localStorage.getItem(`checkpoint-${lesson?.id}`);
    const data = stored ? JSON.parse(stored) : { completed: [], failed: [] };
    data.completed.push(checkpointId);
    localStorage.setItem(`checkpoint-${lesson?.id}`, JSON.stringify(data));
  }, [lesson?.id]);

  const failCheckpoint = useCallback((checkpointId: string) => {
    setCheckpointState(prev => ({
      ...prev,
      failed: new Set([...prev.failed, checkpointId]),
    }));
  }, []);

  const retryCheckpoint = useCallback(() => {
    setCheckpointState(prev => ({
      ...prev,
      active: prev.active ? { ...prev.active } : null,
    }));
  }, []);

  const clearActive = useCallback(() => {
    setCheckpointState(prev => ({ ...prev, active: null }));
    setShouldPause(false);
  }, []);

  return {
    activeCheckpoint: checkpointState.active,
    shouldPause,
    isCompleted: (checkpointId: string) => checkpointState.completed.has(checkpointId),
    isFailed: (checkpointId: string) => checkpointState.failed.has(checkpointId),
    completeCheckpoint,
    failCheckpoint,
    retryCheckpoint,
    clearActive,
  };
};

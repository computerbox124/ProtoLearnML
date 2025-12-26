'use client';

import { useState, useEffect } from 'react';

const STORAGE_KEY = 'neuropath-progress';

export const useProgress = () => {
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Load from localStorage
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setCompletedLessons(new Set(parsed));
      } catch (e) {
        console.error('Failed to parse progress:', e);
      }
    }
  }, []);

  const markCompleted = (lessonId: string) => {
    setCompletedLessons(prev => {
      const next = new Set(prev);
      next.add(lessonId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(next)));
      return next;
    });
  };

  const calculateProgress = (totalLessons: number): number => {
    return Math.round((completedLessons.size / totalLessons) * 100);
  };

  return {
    completedLessons,
    markCompleted,
    calculateProgress,
    isCompleted: (lessonId: string) => completedLessons.has(lessonId),
  };
};

'use client';

import { ChevronRight } from 'lucide-react';
import { useLessonNavigation } from '@/lib/hooks/useLessonNavigation';
import { useProgress } from '@/lib/hooks/useProgress';
import type { Chapter, Lesson } from '@/types';

interface HeaderProps {
  chapter: Chapter;
  lesson: Lesson;
}

export const Header = ({ chapter, lesson }: HeaderProps) => {
  const { navigateToLesson, getNextLesson } = useLessonNavigation();
  const { markCompleted, isCompleted } = useProgress();

  const handleNext = () => {
    markCompleted(lesson.id);
    const next = getNextLesson();
    if (next) {
      navigateToLesson(next.chapterId, next.lessonId);
    }
  };

  return (
    <header className="h-16 border-b border-slate-800 flex items-center justify-between px-4 md:px-6 bg-slate-900/50 backdrop-blur-sm">
      <div className="flex flex-col min-w-0 flex-1">
        <span className="text-xs text-slate-400 uppercase truncate">{chapter.title}</span>
        <h2 className="text-base md:text-lg font-bold text-white truncate">{lesson.title}</h2>
      </div>
      <button
        onClick={handleNext}
        className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 touch-manipulation min-h-[44px] ml-4 flex-shrink-0"
      >
        Next
        <ChevronRight size={16} />
      </button>
    </header>
  );
};

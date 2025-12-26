'use client';

import { useState } from 'react';
import { CheckCircle, ChevronRight, ChevronDown, Brain, X } from 'lucide-react';
import { courseCurriculum } from '@/lib/data/curriculum';
import { useProgress } from '@/lib/hooks/useProgress';
import { useLessonNavigation } from '@/lib/hooks/useLessonNavigation';
import { parseDurationToSeconds } from '@/lib/utils/time';
import { cn } from '@/lib/utils/cn';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentChapterId: string;
  currentLessonId: string;
}

export const Sidebar = ({ isOpen, onClose, currentChapterId, currentLessonId }: SidebarProps) => {
  const [expandedChapters, setExpandedChapters] = useState<Set<string>>(new Set([currentChapterId]));
  const { isCompleted, calculateProgress } = useProgress();
  const { navigateToLesson } = useLessonNavigation();

  const allLessons = courseCurriculum.flatMap(c => c.lessons);
  const progress = calculateProgress(allLessons.length);

  const toggleChapter = (chapterId: string) => {
    setExpandedChapters(prev => {
      const next = new Set(prev);
      if (next.has(chapterId)) {
        next.delete(chapterId);
      } else {
        next.add(chapterId);
      }
      return next;
    });
  };

  const getChapterDuration = (chapterId: string) => {
    const chapter = courseCurriculum.find(c => c.id === chapterId);
    if (!chapter) return '0 min';
    const sec = chapter.lessons.reduce((acc, l) => acc + parseDurationToSeconds(l.duration), 0);
    return `${Math.round(sec / 60)} min`;
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 md:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={cn(
          "fixed md:relative h-full z-40 transition-transform bg-slate-900 border-r border-slate-800 flex flex-col shadow-2xl w-72 md:w-80",
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        <div className="p-4 border-b border-slate-800 flex justify-between items-center">
          <div className="flex gap-2 text-blue-400 font-bold text-xl">
            <Brain size={20} />
            <span>NeuroPath</span>
          </div>
          <button
            onClick={onClose}
            className="md:hidden text-slate-400 hover:text-white touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-6 py-4">
          <div className="flex justify-between text-xs mb-1">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded">
            <div
              className="bg-blue-500 h-2 rounded transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {courseCurriculum.map((chapter) => {
            const IconComponent = chapter.icon;
            const isExpanded = expandedChapters.has(chapter.id);
            const isActive = chapter.id === currentChapterId;

            return (
              <div key={chapter.id} className="mb-1">
                <button
                  onClick={() => toggleChapter(chapter.id)}
                  className={cn(
                    "w-full px-6 py-3 flex justify-between hover:bg-slate-800 transition-colors touch-manipulation min-h-[44px]",
                    isActive && "text-blue-400 bg-slate-800/50"
                  )}
                >
                  <div className="flex items-center gap-3 font-medium text-sm">
                    <IconComponent size={18} />
                    <span>{chapter.title}</span>
                  </div>
                  {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>
                {isExpanded && (
                  <div className="bg-slate-950/30 py-1">
                    {chapter.lessons.map((lesson) => {
                      const isLessonActive = chapter.id === currentChapterId && lesson.id === currentLessonId;
                      return (
                        <button
                          key={lesson.id}
                          onClick={() => {
                            navigateToLesson(chapter.id, lesson.id);
                            if (window.innerWidth < 768) onClose();
                          }}
                          className={cn(
                            "w-full pl-12 pr-4 py-2 flex justify-between text-sm transition-colors touch-manipulation min-h-[44px]",
                            isLessonActive
                              ? "text-white border-l-2 border-blue-500 bg-blue-500/10"
                              : "text-slate-400 hover:text-slate-300"
                          )}
                        >
                          <div className="flex items-center gap-2 truncate">
                            {isCompleted(lesson.id) ? (
                              <CheckCircle size={14} className="text-green-500 flex-shrink-0" />
                            ) : (
                              <div className="w-3.5 h-3.5 rounded-full border border-slate-600 flex-shrink-0" />
                            )}
                            <span className="truncate">{lesson.title}</span>
                          </div>
                          <span className="text-[10px] opacity-50 ml-2 flex-shrink-0">{lesson.duration}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </aside>
    </>
  );
};

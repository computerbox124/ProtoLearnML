'use client';

import { useState } from 'react';
import { Menu } from 'lucide-react';
import { getLesson, getChapter } from '@/lib/data/curriculum';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { VideoPlayer } from '@/components/player/VideoPlayer';
import { LearnTab } from '@/components/content/LearnTab';
import { QuizTab } from '@/components/content/QuizTab';
import { AssignmentTab } from '@/components/content/AssignmentTab';
import { useRouter } from 'next/navigation';

interface LessonPageClientProps {
  chapterId: string;
  lessonId: string;
}

export const LessonPageClient = ({ chapterId, lessonId }: LessonPageClientProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'learn' | 'quiz' | 'assignment'>('learn');
  const router = useRouter();

  const chapter = getChapter(chapterId);
  const lesson = getLesson(chapterId, lessonId);

  if (!chapter || !lesson) {
    router.push('/linear-algebra/vectors');
    return null;
  }

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        currentChapterId={chapterId}
        currentLessonId={lessonId}
      />
      <main className="flex-1 flex flex-col h-full min-w-0 bg-slate-950 relative">
        <div className="md:hidden p-4 border-b border-slate-800">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-slate-400 hover:text-white touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
        <Header chapter={chapter} lesson={lesson} />
        <div className="flex-1 overflow-y-auto p-4 md:p-8 max-w-7xl mx-auto w-full">
          <VideoPlayer lesson={lesson} />
          <div className="flex border-b border-slate-800 mb-6 mt-6">
            {(['learn', 'quiz', 'assignment'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 md:px-6 py-3 text-sm font-medium border-b-2 capitalize transition-colors touch-manipulation min-h-[44px] ${
                  activeTab === tab
                    ? 'border-blue-500 text-blue-400'
                    : 'border-transparent text-slate-400 hover:text-slate-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="min-h-[300px]">
            {activeTab === 'learn' && <LearnTab lesson={lesson} />}
            {activeTab === 'quiz' && <QuizTab lesson={lesson} />}
            {activeTab === 'assignment' && <AssignmentTab lesson={lesson} />}
          </div>
          <div className="h-20"></div>
        </div>
      </main>
    </div>
  );
};

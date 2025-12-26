'use client';

import { useRouter, usePathname } from 'next/navigation';
import { courseCurriculum } from '@/lib/data/curriculum';

export const useLessonNavigation = () => {
  const router = useRouter();
  const pathname = usePathname();

  const navigateToLesson = (chapterId: string, lessonId: string) => {
    router.push(`/${chapterId}/${lessonId}`);
  };

  const getCurrentLesson = () => {
    const parts = pathname.split('/').filter(Boolean);
    if (parts.length >= 2) {
      const chapterId = parts[0];
      const lessonId = parts[1];
      const chapter = courseCurriculum.find(c => c.id === chapterId);
      if (chapter) {
        const lesson = chapter.lessons.find(l => l.id === lessonId);
        return { chapter, lesson };
      }
    }
    return { chapter: null, lesson: null };
  };

  const getNextLesson = () => {
    const { chapter, lesson } = getCurrentLesson();
    if (!chapter || !lesson) return null;

    const lessonIndex = chapter.lessons.findIndex(l => l.id === lesson.id);
    if (lessonIndex < chapter.lessons.length - 1) {
      return { chapterId: chapter.id, lessonId: chapter.lessons[lessonIndex + 1].id };
    }

    // Move to next chapter
    const chapterIndex = courseCurriculum.findIndex(c => c.id === chapter.id);
    if (chapterIndex < courseCurriculum.length - 1) {
      const nextChapter = courseCurriculum[chapterIndex + 1];
      return { chapterId: nextChapter.id, lessonId: nextChapter.lessons[0].id };
    }

    return null;
  };

  const getPrevLesson = () => {
    const { chapter, lesson } = getCurrentLesson();
    if (!chapter || !lesson) return null;

    const lessonIndex = chapter.lessons.findIndex(l => l.id === lesson.id);
    if (lessonIndex > 0) {
      return { chapterId: chapter.id, lessonId: chapter.lessons[lessonIndex - 1].id };
    }

    // Move to previous chapter
    const chapterIndex = courseCurriculum.findIndex(c => c.id === chapter.id);
    if (chapterIndex > 0) {
      const prevChapter = courseCurriculum[chapterIndex - 1];
      return { chapterId: prevChapter.id, lessonId: prevChapter.lessons[prevChapter.lessons.length - 1].id };
    }

    return null;
  };

  return {
    navigateToLesson,
    getCurrentLesson,
    getNextLesson,
    getPrevLesson,
  };
};

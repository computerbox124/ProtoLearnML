import { Info } from 'lucide-react';
import type { Lesson } from '@/types';

interface LearnTabProps {
  lesson: Lesson;
}

export const LearnTab = ({ lesson }: LearnTabProps) => {
  return (
    <div className="prose prose-invert max-w-none">
      <p className="text-slate-200 leading-relaxed">{lesson.content}</p>
      <div className="bg-slate-900 p-4 md:p-6 rounded border-l-4 border-blue-500 mt-4 text-sm text-slate-400 flex gap-3">
        <Info size={20} className="flex-shrink-0 mt-0.5" />
        <div>
          <strong>Note:</strong> Concepts in this visualizer are interactive. Pay attention to the animation flow.
        </div>
      </div>
    </div>
  );
};

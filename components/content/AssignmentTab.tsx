import type { Lesson } from '@/types';

interface AssignmentTabProps {
  lesson: Lesson;
}

export const AssignmentTab = ({ lesson }: AssignmentTabProps) => {
  if (!lesson.assignment) {
    return <div className="text-slate-500">No assignment available for this lesson.</div>;
  }

  return (
    <div className="flex flex-col md:flex-row gap-6 min-h-[400px]">
      <div className="flex-1 p-4 md:p-6 bg-slate-900 rounded-xl border border-slate-800">
        <h3 className="font-bold mb-2 text-white">Task:</h3>
        <p className="text-slate-300">{lesson.assignment}</p>
      </div>
      <div className="flex-1 bg-slate-900 rounded-xl border border-slate-800 p-4 font-mono text-sm text-slate-300 overflow-auto">
        <pre className="whitespace-pre-wrap">{lesson.assignment}</pre>
      </div>
    </div>
  );
};

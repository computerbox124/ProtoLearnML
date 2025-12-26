import type { Lesson } from '@/types';

interface QuizTabProps {
  lesson: Lesson;
}

export const QuizTab = ({ lesson }: QuizTabProps) => {
  if (lesson.quiz.length === 0) {
    return <div className="text-slate-500">No quiz available for this lesson.</div>;
  }

  return (
    <div className="space-y-6">
      {lesson.quiz.map((q, i) => (
        <div key={i} className="p-4 md:p-6 bg-slate-900 rounded-xl border border-slate-800">
          <p className="font-medium mb-4 text-white">{q.question}</p>
          <div className="space-y-2">
            {q.options.map((opt, idx) => (
              <div
                key={idx}
                className={`p-3 border rounded ${
                  idx === q.correct
                    ? 'border-green-500 bg-green-900/20 text-green-400'
                    : 'border-slate-700 text-slate-300'
                }`}
              >
                {opt}
              </div>
            ))}
          </div>
          {q.explanation && (
            <div className="mt-4 p-3 bg-blue-900/20 border border-blue-500 rounded text-blue-300 text-sm">
              <strong>Explanation:</strong> {q.explanation}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

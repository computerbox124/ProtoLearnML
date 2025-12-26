'use client';

import { useState } from 'react';
import { Checkpoint } from '@/types';

interface AssignmentCheckpointProps {
  assignment: NonNullable<Checkpoint['assignment']>;
  onSubmit: (isValid: boolean) => void;
  isCorrect: boolean | null;
}

export const AssignmentCheckpoint = ({
  assignment,
  onSubmit,
  isCorrect,
}: AssignmentCheckpointProps) => {
  const [answer, setAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);

  const handleSubmit = () => {
    if (!answer.trim()) return;
    const isValid = assignment.validation(answer);
    onSubmit(isValid);
  };

  return (
    <div className="space-y-4">
      <p className="text-lg text-white font-medium">{assignment.prompt}</p>
      <textarea
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Enter your code or answer here..."
        className="w-full h-48 bg-slate-800 border border-slate-700 rounded-lg p-4 text-white font-mono text-sm resize-none focus:outline-none focus:border-blue-500"
        disabled={isCorrect !== null}
      />
      {assignment.hint && (
        <button
          onClick={() => setShowHint(!showHint)}
          className="text-blue-400 hover:text-blue-300 text-sm touch-manipulation min-h-[44px]"
        >
          {showHint ? 'Hide Hint' : 'Show Hint'}
        </button>
      )}
      {showHint && assignment.hint && (
        <div className="bg-blue-900/20 border border-blue-500 rounded-lg p-4 text-blue-300">
          <p className="font-semibold mb-2">Hint:</p>
          <p>{assignment.hint}</p>
        </div>
      )}
      <button
        onClick={handleSubmit}
        disabled={isCorrect !== null || !answer.trim()}
        className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white rounded-lg font-medium touch-manipulation min-h-[44px]"
      >
        {isCorrect === null ? 'Submit' : isCorrect ? 'Correct!' : 'Incorrect'}
      </button>
      {isCorrect === false && assignment.solution && (
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
          <p className="font-semibold mb-2 text-white">Solution:</p>
          <pre className="text-sm text-slate-300 whitespace-pre-wrap">{assignment.solution}</pre>
        </div>
      )}
    </div>
  );
};

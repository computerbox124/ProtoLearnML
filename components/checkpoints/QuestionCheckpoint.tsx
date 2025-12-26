'use client';

import { useState } from 'react';
import { Checkpoint } from '@/types';

interface QuestionCheckpointProps {
  question: NonNullable<Checkpoint['question']>;
  onAnswer: (correct: boolean) => void;
  isCorrect: boolean | null;
  showExplanation: boolean;
  onShowExplanation: () => void;
}

export const QuestionCheckpoint = ({
  question,
  onAnswer,
  isCorrect,
  showExplanation,
  onShowExplanation,
}: QuestionCheckpointProps) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleSelect = (index: number) => {
    if (isCorrect !== null) return; // Already answered
    setSelectedIndex(index);
    const correct = index === question.correct;
    onAnswer(correct);
  };

  return (
    <div className="space-y-4">
      <p className="text-lg text-white font-medium">{question.text}</p>
      <div className="space-y-2">
        {question.options.map((option, idx) => {
          const isSelected = selectedIndex === idx;
          const isCorrectAnswer = idx === question.correct;
          let className = "p-4 border rounded-lg text-left transition-all touch-manipulation min-h-[44px] ";
          
          if (isCorrect === null) {
            className += "border-slate-700 hover:border-slate-600 cursor-pointer";
          } else if (isCorrectAnswer) {
            className += "border-green-500 bg-green-900/20 text-green-400";
          } else if (isSelected && !isCorrectAnswer) {
            className += "border-red-500 bg-red-900/20 text-red-400";
          } else {
            className += "border-slate-700 text-slate-400";
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={isCorrect !== null}
              className={className}
            >
              {option}
            </button>
          );
        })}
      </div>
      {isCorrect === false && !showExplanation && (
        <button
          onClick={onShowExplanation}
          className="text-blue-400 hover:text-blue-300 text-sm touch-manipulation min-h-[44px]"
        >
          View Explanation
        </button>
      )}
      {showExplanation && question.explanation && (
        <div className="bg-blue-900/20 border border-blue-500 rounded-lg p-4 text-blue-300">
          <p className="font-semibold mb-2">Explanation:</p>
          <p>{question.explanation}</p>
        </div>
      )}
    </div>
  );
};

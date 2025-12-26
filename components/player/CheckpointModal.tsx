'use client';

import { useState } from 'react';
import { X, RotateCcw, Play } from 'lucide-react';
import type { Checkpoint } from '@/types';
import { QuestionCheckpoint } from '@/components/checkpoints/QuestionCheckpoint';
import { AssignmentCheckpoint } from '@/components/checkpoints/AssignmentCheckpoint';

interface CheckpointModalProps {
  checkpoint: Checkpoint;
  onComplete: () => void;
  onRetry: () => void;
  onRewatch: () => void;
}

export const CheckpointModal = ({ checkpoint, onComplete, onRetry, onRewatch }: CheckpointModalProps) => {
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const handleAnswer = (correct: boolean) => {
    setIsCorrect(correct);
    if (correct && checkpoint.required) {
      setTimeout(() => {
        onComplete();
      }, 1500);
    }
  };

  const handleAssignmentSubmit = (isValid: boolean) => {
    setIsCorrect(isValid);
    if (isValid && checkpoint.required) {
      setTimeout(() => {
        onComplete();
      }, 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-slate-900 rounded-xl border border-slate-800 shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-white">Checkpoint</h3>
            {!checkpoint.required && (
              <button
                onClick={onComplete}
                className="text-slate-400 hover:text-white touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            )}
          </div>

          {checkpoint.type === 'question' && checkpoint.question && (
            <QuestionCheckpoint
              question={checkpoint.question}
              onAnswer={handleAnswer}
              isCorrect={isCorrect}
              showExplanation={showExplanation}
              onShowExplanation={() => setShowExplanation(true)}
            />
          )}

          {checkpoint.type === 'assignment' && checkpoint.assignment && (
            <AssignmentCheckpoint
              assignment={checkpoint.assignment}
              onSubmit={handleAssignmentSubmit}
              isCorrect={isCorrect}
            />
          )}

          {isCorrect === false && (
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                onClick={onRewatch}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg touch-manipulation min-h-[44px]"
              >
                <RotateCcw size={16} />
                Watch Again
              </button>
              <button
                onClick={onRetry}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg touch-manipulation min-h-[44px]"
              >
                Try Again
              </button>
            </div>
          )}

          {isCorrect === true && (
            <div className="mt-6">
              <div className="bg-green-900/20 border border-green-500 rounded-lg p-4 text-green-400">
                ✓ Correct! Continuing...
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

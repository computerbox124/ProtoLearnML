import type { LucideIcon } from 'lucide-react';

export interface Quiz {
  question: string;
  options: string[];
  correct: number;
  explanation?: string;
}

export interface Checkpoint {
  id: string;
  timestamp: number; // Percentage (0-100) or time in seconds
  type: 'question' | 'assignment';
  required: boolean; // Must pass to continue
  question?: {
    text: string;
    options: string[];
    correct: number;
    explanation: string;
  };
  assignment?: {
    prompt: string;
    validation: (answer: string) => boolean;
    hint?: string;
    solution?: string;
  };
  rewindOnFail?: number; // Seconds to rewind if failed
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoType: VisualizerType;
  content: string;
  captions: string[];
  quiz: Quiz[];
  assignment: string;
  checkpoints?: Checkpoint[];
}

export interface Chapter {
  id: string;
  title: string;
  icon: LucideIcon;
  lessons: Lesson[];
}

export type VisualizerType =
  | 'vector-ops'
  | 'norms'
  | 'projection'
  | 'matrix-transform'
  | 'tensors'
  | 'determinant'
  | 'inverse'
  | 'kernel'
  | 'rank'
  | 'matrix-mult'
  | 'covariance'
  | 'positive-definite'
  | 'svd'
  | 'eigen'
  | 'probability'
  | 'expectation'
  | 'conditional'
  | 'joint-marginal'
  | 'hypothesis'
  | 'clt'
  | 'entropy'
  | 'kl-divergence'
  | 'bayes'
  | 'mle'
  | 'monte-carlo'
  | 'markov'
  | 'calculus'
  | 'gradient'
  | 'chain-rule'
  | 'integrals'
  | 'hessian'
  | 'taylor'
  | 'encoding'
  | 'scaling'
  | 'split'
  | 'loss-functions'
  | 'metrics'
  | 'learning-curves'
  | 'descent'
  | 'activation'
  | 'bias-variance'
  | 'regularization'
  | 'dimensionality'
  | 'imbalanced'
  | 'hyperparam'
  | 'data-leakage'
  | 'batch-norm'
  | 'regression'
  | 'chart'
  | 'general'
  | 'network'
  | 'tree';

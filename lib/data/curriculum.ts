import type { Chapter, Lesson } from '@/types';
import { Grid, BarChart, Activity, Brain, Layers, Database, Cpu } from 'lucide-react';

// Helper to find checkpoints at specific progress
export const findCheckpointAtProgress = (lesson: Lesson, progress: number): Lesson['checkpoints'] extends (infer T)[] ? T : never | null => {
  if (!lesson.checkpoints) return null;
  return lesson.checkpoints.find(cp => Math.abs(cp.timestamp - progress) < 1) || null;
};

export const courseCurriculum: Chapter[] = [
  {
    id: 'linear-algebra',
    title: '0. Linear Algebra',
    icon: Grid,
    lessons: [
      {
        id: 'vectors',
        title: 'Vectors & Dot Products',
        duration: '8:45',
        videoType: 'vector-ops',
        content: "Vectors are the fundamental building blocks of ML. We explore them physically (magnitude/direction) and computationally. The Dot Product is the key operation for measuring similarity.",
        captions: [
          "1. Definition: A 'Vector' is an ordered list of numbers.",
          "2. Example: House = [2000 sqft, 3 bed, $500k].",
          "3. Geometry: Arrows from origin [0,0].",
          "4. Operations: Scaling and Addition.",
          "5. Dot Product: Σ(a*b). Algebraically simple.",
          "6. Geometry: |A||B|cos(θ). Measures alignment.",
          "7. Projection: B's shadow on A.",
          "8. Orthogonality: 90° angle = 0 Dot Product.",
          "9. NLP: Word Embeddings use this for similarity.",
          "10. RecSys: Matching users to movies."
        ],
        quiz: [{
          question: "Dot product of orthogonal vectors?",
          options: ["0", "1", "Infinity"],
          correct: 0
        }],
        assignment: "Write cosine_similarity function.",
        checkpoints: [
          {
            id: 'cp1',
            timestamp: 30,
            type: 'question',
            required: true,
            question: {
              text: 'What is the dot product of two orthogonal vectors?',
              options: ['0', '1', 'Infinity', 'Undefined'],
              correct: 0,
              explanation: 'Orthogonal vectors have a 90° angle, so cos(90°) = 0, making the dot product 0.'
            }
          },
          {
            id: 'cp2',
            timestamp: 65,
            type: 'assignment',
            required: true,
            assignment: {
              prompt: 'Write a function to calculate cosine similarity between two vectors.',
              validation: (code: string) => {
                return code.includes('dot') && code.includes('norm');
              },
              hint: 'Remember: cosine similarity = dot product / (norm A * norm B)'
            }
          }
        ]
      },
      {
        id: 'norms',
        title: 'Vector Norms (L1 vs L2)',
        duration: '7:15',
        videoType: 'norms',
        content: "Norms measure the 'size' of a vector. L1 (Manhattan) and L2 (Euclidean) lead to different regularization effects.",
        captions: [
          "1. Norm: Function mapping vector to positive length.",
          "2. L2: Euclidean distance (Circle).",
          "3. L1: Manhattan distance (Diamond).",
          "4. Sparsity: L1 encourages zeros (Feature Selection).",
          "5. L-Inf: Max component (Square)."
        ],
        quiz: [{
          question: "L1 Norm shape?",
          options: ["Circle", "Diamond", "Square"],
          correct: 1
        }],
        assignment: "Calculate L1/L2 norms manually."
      },
      {
        id: 'orthogonality',
        title: 'Orthogonality & Projections',
        duration: '8:00',
        videoType: 'projection',
        content: "Projections find the closest point in a subspace, essential for minimizing error in Linear Regression.",
        captions: [
          "1. Orthogonal: Dot product is 0.",
          "2. Projection: Dropping a perpendicular shadow.",
          "3. Error: Distance from point to line.",
          "4. Optimization: Minimizing error length.",
          "5. Basis: Orthonormal basis is ideal."
        ],
        quiz: [{
          question: "Projection minimizes:",
          options: ["Distance/Error", "Area", "Angle"],
          correct: 0
        }],
        assignment: "Project vector b onto a."
      },
      {
        id: 'matrices',
        title: 'Matrices as Transformations',
        duration: '9:15',
        videoType: 'matrix-transform',
        content: "Matrices are functions that transform space (Rotate, Shear, Scale).",
        captions: [
          "1. Grid: Defined by basis i and j.",
          "2. Matrix: Columns are new basis coordinates.",
          "3. Transform: Grid warps to match basis.",
          "4. Linearity: Parallel lines stay parallel.",
          "5. Determinism: Grid tracks all data points."
        ],
        quiz: [{
          question: "Columns of matrix represent:",
          options: ["New basis vectors", "Eigenvalues", "Origin"],
          correct: 0
        }],
        assignment: "Create 90 deg rotation matrix."
      },
      {
        id: 'tensors',
        title: 'Tensors & Dimensions',
        duration: '7:00',
        videoType: 'tensors',
        content: "Generalizing vectors to N-dimensions. The data structure of Deep Learning.",
        captions: [
          "1. Rank 0: Scalar.",
          "2. Rank 1: Vector.",
          "3. Rank 2: Matrix.",
          "4. Rank 3: Cube (RGB Image).",
          "5. Rank 4: Batch of Videos."
        ],
        quiz: [{
          question: "Rank of RGB image?",
          options: ["2", "3", "4"],
          correct: 1
        }],
        assignment: "Reshape 3D tensor to 1D."
      },
      {
        id: 'determinants',
        title: 'The Determinant',
        duration: '7:10',
        videoType: 'determinant',
        content: "Measures how a matrix scales area/volume. Det=0 means information loss.",
        captions: [
          "1. Concept: Area scaling factor.",
          "2. Unit Square: Area starts at 1.",
          "3. Transformed: New area is Determinant.",
          "4. Zero: Space squashed to line/point.",
          "5. Negative: Space flipped."
        ],
        quiz: [{
          question: "Det=0 means:",
          options: ["Invertible", "Singular", "Identity"],
          correct: 1
        }],
        assignment: "Calculate 2x2 determinant."
      },
      {
        id: 'inverse',
        title: 'Inverse Matrices & Systems',
        duration: '7:15',
        videoType: 'inverse',
        content: "Undoing a transformation to solve Ax=b.",
        captions: [
          "1. Forward: Transform x to b.",
          "2. Inverse: Restore b to x.",
          "3. Visual: Shearing back to square grid.",
          "4. Existence: Only if Det != 0."
        ],
        quiz: [{
          question: "A * A_inv equals:",
          options: ["0", "Identity", "A"],
          correct: 1
        }],
        assignment: "Solve linear system with numpy."
      },
      {
        id: 'kernel',
        title: 'Kernel & Range (Null Space)',
        duration: '7:20',
        videoType: 'kernel',
        content: "The set of vectors that map to zero.",
        captions: [
          "1. Kernel: Inputs that become 0.",
          "2. Range: Possible outputs.",
          "3. Collapse: Kernel is lost info.",
          "4. Rank-Nullity Theorem."
        ],
        quiz: [{
          question: "Kernel maps to:",
          options: ["0", "1", "Infinity"],
          correct: 0
        }],
        assignment: "Find null space of matrix."
      },
      {
        id: 'rank',
        title: 'Rank, Basis & Span',
        duration: '6:30',
        videoType: 'rank',
        content: "True dimensionality of data.",
        captions: [
          "1. Basis: Directions we can move.",
          "2. Independence: Vectors don't overlap.",
          "3. Collapse: Dependent vectors line up.",
          "4. Rank: Count of independent dims."
        ],
        quiz: [{
          question: "Rank of 2 collinear vectors?",
          options: ["1", "2", "0"],
          correct: 0
        }],
        assignment: "Check matrix rank."
      },
      {
        id: 'matrix-mult',
        title: 'Matrix Multiplication',
        duration: '7:00',
        videoType: 'matrix-mult',
        content: "Composition of functions.",
        captions: [
          "1. C=AB: Apply B then A.",
          "2. Order: Right to Left.",
          "3. Visual: Rotate then Shear.",
          "4. Non-commutative: Order matters."
        ],
        quiz: [{
          question: "Is AB usually equal to BA?",
          options: ["Yes", "No"],
          correct: 1
        }],
        assignment: "Multiply 2 matrices."
      },
      {
        id: 'covariance',
        title: 'The Covariance Matrix',
        duration: '8:10',
        videoType: 'covariance',
        content: "Summarizing data spread and correlation.",
        captions: [
          "1. Variance: Spread of one var.",
          "2. Covariance: How two move together.",
          "3. Matrix: All pairwise covariances.",
          "4. Geometry: Defines data cloud shape."
        ],
        quiz: [{
          question: "Diagonal of Cov matrix?",
          options: ["Variances", "Means", "Zeros"],
          correct: 0
        }],
        assignment: "Calculate covariance."
      },
      {
        id: 'positive-definite',
        title: 'Positive Definite Matrices',
        duration: '6:50',
        videoType: 'positive-definite',
        content: "Matrices defining convex 'bowls'.",
        captions: [
          "1. Definition: xAx > 0.",
          "2. Visual: Bowl shape (Minima).",
          "3. Eigenvalues: All positive.",
          "4. Optimization: Hessian must be PD."
        ],
        quiz: [{
          question: "PD Matrix eigenvalues?",
          options: ["Positive", "Negative", "Mixed"],
          correct: 0
        }],
        assignment: "Check if matrix is PD."
      },
      {
        id: 'svd',
        title: 'Singular Value Decomposition (SVD)',
        duration: '8:30',
        videoType: 'svd',
        content: "Factorizing any matrix into Rotation-Stretch-Rotation.",
        captions: [
          "1. Goal: A = U Σ V^T.",
          "2. V^T: First rotation.",
          "3. Sigma: Axis scaling.",
          "4. U: Final rotation.",
          "5. Compression: Keep top singular values."
        ],
        quiz: [{
          question: "SVD works on:",
          options: ["Square only", "Any matrix"],
          correct: 1
        }],
        assignment: "Compute SVD."
      },
      {
        id: 'eigen',
        title: 'Eigenvectors & Eigenvalues',
        duration: '7:45',
        videoType: 'eigen',
        content: "Vectors that span their own line during transformation.",
        captions: [
          "1. Observation: Vectors rotate.",
          "2. Exception: Eigenvectors don't.",
          "3. Value: Stretch factor.",
          "4. PCA: Eigenvectors of Covariance."
        ],
        quiz: [{
          question: "Eigenvector changes:",
          options: ["Length only", "Direction", "Neither"],
          correct: 0
        }],
        assignment: "Find Eigenvalues."
      }
    ]
  },
  {
    id: 'probability-statistics',
    title: '1. Probability & Statistics',
    icon: BarChart,
    lessons: [
      {
        id: 'probability',
        title: 'Probability & Distributions',
        duration: '8:20',
        videoType: 'probability',
        content: "Distributions describe likelihood.",
        captions: [
          "1. Random Var: X.",
          "2. PDF: Density curve.",
          "3. Normal: Bell curve.",
          "4. Area: Sums to 1."
        ],
        quiz: [{
          question: "Area under PDF?",
          options: ["1", "100", "Variable"],
          correct: 0
        }],
        assignment: "Plot Normal dist."
      },
      {
        id: 'expectation',
        title: 'Expectation & Variance',
        duration: '7:45',
        videoType: 'expectation',
        content: "Mean (Balance point) and Spread.",
        captions: [
          "1. Mean: Center of mass.",
          "2. Variance: Spread.",
          "3. Linearity: E[A+B]=E[A]+E[B]."
        ],
        quiz: [{
          question: "Expectation is:",
          options: ["Mean", "Median", "Mode"],
          correct: 0
        }],
        assignment: "Calc Mean/Var."
      },
      {
        id: 'conditional',
        title: 'Conditional Probability',
        duration: '7:30',
        videoType: 'conditional',
        content: "Updating beliefs.",
        captions: [
          "1. Venn: A and B circles.",
          "2. Condition: Zoom into B.",
          "3. Formula: P(AB)/P(B)."
        ],
        quiz: [{
          question: "P(A|B) depends on:",
          options: ["B happening", "A happening"],
          correct: 0
        }],
        assignment: "Calc conditional."
      },
      {
        id: 'joint-marginal',
        title: 'Joint & Marginal Probability',
        duration: '7:50',
        videoType: 'joint-marginal',
        content: "Multi-variable probabilities.",
        captions: [
          "1. Joint: Grid.",
          "2. Marginal: Sum rows/cols.",
          "3. Independence: P(X)P(Y)."
        ],
        quiz: [{
          question: "Marginalizing:",
          options: ["Sums out variable", "Multiplies"],
          correct: 0
        }],
        assignment: "Marginalize a grid."
      },
      {
        id: 'hypothesis',
        title: 'Hypothesis Testing',
        duration: '8:00',
        videoType: 'hypothesis',
        content: "Null Hypothesis and P-values.",
        captions: [
          "1. H0: Null assumption.",
          "2. Distribution: Bell curve.",
          "3. P-value: Tail area.",
          "4. Significance: < 0.05."
        ],
        quiz: [{
          question: "Low p-value means:",
          options: ["Reject H0", "Keep H0"],
          correct: 0
        }],
        assignment: "Run t-test."
      },
      {
        id: 'clt',
        title: 'The Central Limit Theorem',
        duration: '8:00',
        videoType: 'clt',
        content: "Convergence to Normal.",
        captions: [
          "1. Start: Random dist.",
          "2. Sum: Add independent samples.",
          "3. Result: Bell curve emerges."
        ],
        quiz: [{
          question: "CLT applies to:",
          options: ["Sums/Means", "Products", "Max"],
          correct: 0
        }],
        assignment: "Simulate CLT."
      },
      {
        id: 'entropy',
        title: 'Information Theory (Entropy)',
        duration: '8:10',
        videoType: 'entropy',
        content: "Measuring surprise/uncertainty.",
        captions: [
          "1. Info: Surprise factor.",
          "2. Entropy: Avg surprise.",
          "3. High: Flat/Uncertain.",
          "4. Low: Peaked/Certain."
        ],
        quiz: [{
          question: "Max entropy dist?",
          options: ["Uniform", "Normal", "Delta"],
          correct: 0
        }],
        assignment: "Calc Entropy."
      },
      {
        id: 'kl-divergence',
        title: 'KL Divergence',
        duration: '8:40',
        videoType: 'kl-divergence',
        content: "Distance between distributions.",
        captions: [
          "1. Goal: Match P and Q.",
          "2. Formula: Expectation of log diff.",
          "3. Asymmetric: A->B != B->A."
        ],
        quiz: [{
          question: "KL is:",
          options: ["Asymmetric", "Symmetric"],
          correct: 0
        }],
        assignment: "Calc KL."
      },
      {
        id: 'bayes',
        title: "Bayes' Theorem",
        duration: '9:00',
        videoType: 'bayes',
        content: "Inverting probability.",
        captions: [
          "1. Prior: Initial belief.",
          "2. Likelihood: Evidence.",
          "3. Posterior: Updated belief."
        ],
        quiz: [{
          question: "Prior is:",
          options: ["Before data", "After data"],
          correct: 0
        }],
        assignment: "Bayes update."
      },
      {
        id: 'mle',
        title: 'Maximum Likelihood Estimation (MLE)',
        duration: '8:45',
        videoType: 'mle',
        content: "Fitting parameters.",
        captions: [
          "1. Data: Observed points.",
          "2. Model: Gaussian.",
          "3. Goal: Maximize prob of data."
        ],
        quiz: [{
          question: "MLE maximizes:",
          options: ["Likelihood", "Error"],
          correct: 0
        }],
        assignment: "Implement MLE."
      },
      {
        id: 'monte-carlo',
        title: 'Monte Carlo Methods',
        duration: '8:15',
        videoType: 'monte-carlo',
        content: "Solving via randomness.",
        captions: [
          "1. Problem: Hard integral.",
          "2. Method: Random sampling.",
          "3. Approx: Count hits/misses."
        ],
        quiz: [{
          question: "MC uses:",
          options: ["Randomness", "Formulas"],
          correct: 0
        }],
        assignment: "Estimate Pi."
      },
      {
        id: 'markov',
        title: 'Markov Chains',
        duration: '8:30',
        videoType: 'markov',
        content: "State transitions.",
        captions: [
          "1. States: A, B, C.",
          "2. Transitions: Probabilities.",
          "3. Property: Memoryless.",
          "4. Steady State: Equilibrium."
        ],
        quiz: [{
          question: "Markov property?",
          options: ["Memoryless", "History dependent"],
          correct: 0
        }],
        assignment: "Simulate Chain."
      }
    ]
  },
  {
    id: 'calculus',
    title: '2. Calculus',
    icon: Activity,
    lessons: [
      {
        id: 'calculus',
        title: 'Calculus: The Derivative',
        duration: '6:00',
        videoType: 'calculus',
        content: "Slope of the function.",
        captions: [
          "1. Tangent line.",
          "2. Slope = Rate of change.",
          "3. Gradient descent direction."
        ],
        quiz: [{
          question: "Derivative is:",
          options: ["Slope", "Area"],
          correct: 0
        }],
        assignment: "Diff function."
      },
      {
        id: 'gradient',
        title: 'Partial Derivatives & The Gradient',
        duration: '7:15',
        videoType: 'gradient',
        content: "Slopes in 3D.",
        captions: [
          "1. Partial: Slope in one axis.",
          "2. Gradient: Vector of partials.",
          "3. Points: Steepest ascent."
        ],
        quiz: [{
          question: "Gradient points:",
          options: ["Uphill", "Downhill"],
          correct: 0
        }],
        assignment: "Compute gradient."
      },
      {
        id: 'chain-rule',
        title: 'The Chain Rule',
        duration: '8:30',
        videoType: 'chain-rule',
        content: "Backpropagation engine.",
        captions: [
          "1. Composition.",
          "2. Multiply local derivatives.",
          "3. Forward vs Backward pass."
        ],
        quiz: [{
          question: "Chain rule for:",
          options: ["Nested functions", "Sums"],
          correct: 0
        }],
        assignment: "Apply chain rule."
      },
      {
        id: 'integrals',
        title: 'Integrals (Area & Probability)',
        duration: '6:45',
        videoType: 'integrals',
        content: "Area under curve.",
        captions: [
          "1. Reverse of derivative.",
          "2. Accumulation.",
          "3. Riemann sums.",
          "4. Probability mass."
        ],
        quiz: [{
          question: "Integral is:",
          options: ["Area", "Slope"],
          correct: 0
        }],
        assignment: "Riemann sum."
      },
      {
        id: 'hessian',
        title: 'The Hessian Matrix (Curvature)',
        duration: '7:20',
        videoType: 'hessian',
        content: "Curvature.",
        captions: [
          "1. 2nd derivatives.",
          "2. Curvature info.",
          "3. Bowl vs Saddle.",
          "4. Newton's Method."
        ],
        quiz: [{
          question: "Hessian contains:",
          options: ["2nd derivatives", "1st derivatives"],
          correct: 0
        }],
        assignment: "Compute Hessian."
      },
      {
        id: 'taylor',
        title: 'Taylor Series Approximation',
        duration: '6:50',
        videoType: 'taylor',
        content: "Approximating functions.",
        captions: [
          "1. Polynomial approx.",
          "2. 1st order: Line.",
          "3. 2nd order: Parabola.",
          "4. Convergence."
        ],
        quiz: [{
          question: "1st order Taylor is:",
          options: ["Tangent line", "Parabola"],
          correct: 0
        }],
        assignment: "Taylor expansion."
      }
    ]
  },
  {
    id: 'foundations',
    title: '3. Foundations of ML',
    icon: Brain,
    lessons: [
      {
        id: 'definitions',
        title: 'Definition & Types of Learning',
        duration: '5:00',
        videoType: 'general',
        content: "What is ML?",
        captions: [
          "1. Supervised: Labels.",
          "2. Unsupervised: No labels.",
          "3. RL: Rewards."
        ],
        quiz: [{
          question: "Supervised uses:",
          options: ["Labels", "No labels"],
          correct: 0
        }],
        assignment: "Classify problems."
      },
      {
        id: 'encoding',
        title: 'Categorical Data Encoding',
        duration: '7:00',
        videoType: 'encoding',
        content: "Text to numbers.",
        captions: [
          "1. Label Encoding.",
          "2. One-Hot.",
          "3. Embeddings."
        ],
        quiz: [{
          question: "One-Hot output:",
          options: ["Binary vector", "Scalar"],
          correct: 0
        }],
        assignment: "One-hot encode."
      },
      {
        id: 'scaling',
        title: 'Feature Scaling (Normalization)',
        duration: '6:45',
        videoType: 'scaling',
        content: "Normalizing ranges.",
        captions: [
          "1. Min-Max.",
          "2. Standardization.",
          "3. Gradient descent speed."
        ],
        quiz: [{
          question: "Z-score mean?",
          options: ["0", "1"],
          correct: 0
        }],
        assignment: "Scale data."
      },
      {
        id: 'imbalanced',
        title: 'Imbalanced Data & SMOTE',
        duration: '7:45',
        videoType: 'imbalanced',
        content: "Handling skewed classes like Fraud (1%) vs Normal (99%).",
        captions: [
          "1. The Problem: Bias to majority.",
          "2. Undersampling: Remove majority.",
          "3. Oversampling: Duplicate minority.",
          "4. SMOTE: Create synthetic examples."
        ],
        quiz: [{
          question: "SMOTE creates:",
          options: ["Synthetic examples", "Duplicates"],
          correct: 0
        }],
        assignment: "Use SMOTE in sklearn."
      },
      {
        id: 'data-leakage',
        title: 'Data Leakage',
        duration: '6:30',
        videoType: 'data-leakage',
        content: "When future information contaminates training.",
        captions: [
          "1. Problem: Model sees future.",
          "2. Time-series: Using tomorrow to predict today.",
          "3. Result: Great test score, failure in prod."
        ],
        quiz: [{
          question: "Data leakage causes:",
          options: ["Overoptimistic results", "Low accuracy"],
          correct: 0
        }],
        assignment: "Fix leakage in dataset."
      },
      {
        id: 'data-split',
        title: 'Train/Test Split & CV',
        duration: '7:30',
        videoType: 'split',
        content: "Validation strategies.",
        captions: [
          "1. Hold-out set.",
          "2. K-Fold CV.",
          "3. Overfitting check."
        ],
        quiz: [{
          question: "CV stands for:",
          options: ["Cross Validation", "Computer Vision"],
          correct: 0
        }],
        assignment: "K-Fold split."
      },
      {
        id: 'loss-functions',
        title: 'Loss Functions (MSE vs Cross-Entropy)',
        duration: '8:45',
        videoType: 'loss-functions',
        content: "Scoring models.",
        captions: [
          "1. Regression: MSE.",
          "2. Classification: Cross-Entropy.",
          "3. Optimization goal."
        ],
        quiz: [{
          question: "Regression uses:",
          options: ["MSE", "Log Loss"],
          correct: 0
        }],
        assignment: "Implement MSE."
      },
      {
        id: 'metrics',
        title: 'Evaluation Metrics (ROC & AUC)',
        duration: '8:20',
        videoType: 'metrics',
        content: "Beyond accuracy.",
        captions: [
          "1. Confusion Matrix.",
          "2. Precision/Recall.",
          "3. ROC/AUC.",
          "4. F1 Score."
        ],
        quiz: [{
          question: "Recall is:",
          options: ["TP/(TP+FN)", "TP/(TP+FP)"],
          correct: 0
        }],
        assignment: "Calc F1."
      },
      {
        id: 'learning-curves',
        title: 'Learning Curves',
        duration: '8:15',
        videoType: 'learning-curves',
        content: "Diagnosing bias/variance.",
        captions: [
          "1. Train vs Val loss.",
          "2. Overfitting gap.",
          "3. Underfitting plateau."
        ],
        quiz: [{
          question: "Large gap means:",
          options: ["Overfitting", "Underfitting"],
          correct: 0
        }],
        assignment: "Plot curves."
      },
      {
        id: 'hyperparam',
        title: 'Hyperparameter Tuning',
        duration: '7:30',
        videoType: 'hyperparam',
        content: "Finding the best settings (K, Alpha) that aren't learned.",
        captions: [
          "1. Hyperparameters: Configs.",
          "2. Grid Search: Brute force.",
          "3. Random Search: Random jumps.",
          "4. Bayesian Opt: Smart search."
        ],
        quiz: [{
          question: "Grid search is:",
          options: ["Exhaustive", "Random"],
          correct: 0
        }],
        assignment: "Grid Search CV."
      },
      {
        id: 'optimization',
        title: 'Optimization & Gradient Descent',
        duration: '4:15',
        videoType: 'descent',
        content: "Finding the minimum.",
        captions: [
          "1. Landscape.",
          "2. Gradient.",
          "3. Step size."
        ],
        quiz: [{
          question: "GD finds:",
          options: ["Minimum", "Maximum"],
          correct: 0
        }],
        assignment: "Implement GD."
      },
      {
        id: 'batch-norm',
        title: 'Batch Normalization',
        duration: '7:15',
        videoType: 'batch-norm',
        content: "Stabilizing deep networks.",
        captions: [
          "1. Covariate Shift.",
          "2. Normalizing layer inputs.",
          "3. Faster training."
        ],
        quiz: [{
          question: "Batch Norm reduces:",
          options: ["Covariate Shift", "Model Size"],
          correct: 0
        }],
        assignment: "Add BN layer."
      },
      {
        id: 'activation',
        title: 'Activation Functions',
        duration: '7:50',
        videoType: 'activation',
        content: "Non-linearity.",
        captions: [
          "1. Linearity limit.",
          "2. Sigmoid/Tanh.",
          "3. ReLU.",
          "4. Vanishing gradient."
        ],
        quiz: [{
          question: "ReLU formula:",
          options: ["max(0,x)", "1/(1+e^-x)"],
          correct: 0
        }],
        assignment: "Plot ReLU."
      },
      {
        id: 'bias-variance',
        title: 'The Bias-Variance Trade-off',
        duration: '3:50',
        videoType: 'chart',
        content: "Balancing complexity.",
        captions: [
          "1. Underfit: High Bias.",
          "2. Overfit: High Variance.",
          "3. Sweet spot."
        ],
        quiz: [{
          question: "Overfit has:",
          options: ["High Variance", "High Bias"],
          correct: 0
        }],
        assignment: "Draw trade-off."
      },
      {
        id: 'regularization',
        title: 'Regularization (L1 vs L2)',
        duration: '7:45',
        videoType: 'regularization',
        content: "Penalizing weights.",
        captions: [
          "1. L2 Ridge (Circle).",
          "2. L1 Lasso (Diamond).",
          "3. Sparsity."
        ],
        quiz: [{
          question: "Lasso leads to:",
          options: ["Sparsity", "Smoothness"],
          correct: 0
        }],
        assignment: "Ridge regression."
      },
      {
        id: 'dimensionality',
        title: 'The Curse of Dimensionality',
        duration: '6:50',
        videoType: 'dimensionality',
        content: "Sparse high-dim spaces.",
        captions: [
          "1. 1D Dense.",
          "2. 3D Empty.",
          "3. Distance meaningless."
        ],
        quiz: [{
          question: "High dim distance:",
          options: ["Meaningless", "Precise"],
          correct: 0
        }],
        assignment: "Simulate points."
      }
    ]
  },
  {
    id: 'supervised',
    title: '4. Supervised Learning',
    icon: Activity,
    lessons: [
      {
        id: 'linear-regression',
        title: 'Linear Regression',
        duration: '4:00',
        videoType: 'regression',
        content: "Predicting continuous values.",
        captions: ["Fitting a line.", "Minimizing residuals."],
        quiz: [],
        assignment: ""
      },
      {
        id: 'naive-bayes',
        title: 'Naive Bayes Classifier',
        duration: '3:25',
        videoType: 'chart',
        content: "Probabilistic classification.",
        captions: ["Bayes theorem application.", "Independence assumption."],
        quiz: [],
        assignment: ""
      },
      {
        id: 'svm-knn',
        title: 'SVM & KNN',
        duration: '5:00',
        videoType: 'general',
        content: "Margins and Neighbors.",
        captions: ["Hyperplanes.", "Nearest Neighbors."],
        quiz: [],
        assignment: ""
      }
    ]
  },
  {
    id: 'trees',
    title: '5. Trees & Ensembles',
    icon: Layers,
    lessons: [
      {
        id: 'decision-trees',
        title: 'Decision Trees',
        duration: '5:00',
        videoType: 'tree',
        content: "Splitting data.",
        captions: ["Nodes and Leaves.", "Information Gain."],
        quiz: [],
        assignment: ""
      },
      {
        id: 'ensembles',
        title: 'Ensembles (Random Forest)',
        duration: '6:00',
        videoType: 'tree',
        content: "Bagging trees.",
        captions: ["Voting mechanism.", "Reducing variance."],
        quiz: [],
        assignment: ""
      },
      {
        id: 'gbm',
        title: 'Gradient Boosting',
        duration: '7:00',
        videoType: 'tree',
        content: "Boosting weak learners.",
        captions: ["Sequential correction.", "Residual fitting."],
        quiz: [],
        assignment: ""
      }
    ]
  },
  {
    id: 'unsupervised',
    title: '6. Unsupervised Learning',
    icon: Database,
    lessons: [
      {
        id: 'pca',
        title: 'PCA',
        duration: '6:00',
        videoType: 'matrix-transform',
        content: "Dimensionality reduction.",
        captions: ["Projecting to principal components.", "Variance preservation."],
        quiz: [],
        assignment: ""
      },
      {
        id: 'clustering',
        title: 'Clustering (K-Means)',
        duration: '5:30',
        videoType: 'chart',
        content: "Grouping data.",
        captions: ["Centroids.", "Iterative assignment."],
        quiz: [],
        assignment: ""
      },
      {
        id: 'anomaly',
        title: 'Anomaly Detection',
        duration: '5:00',
        videoType: 'regression',
        content: "Finding outliers.",
        captions: ["Density estimation.", "Isolation forests."],
        quiz: [],
        assignment: ""
      }
    ]
  },
  {
    id: 'deep-learning',
    title: '7. Deep Learning',
    icon: Cpu,
    lessons: [
      {
        id: 'nn-mlp',
        title: 'Neural Networks (MLPs)',
        duration: '5:30',
        videoType: 'network',
        content: "Multi-layer Perceptrons.",
        captions: ["Layers.", "Weights.", "Forward pass."],
        quiz: [],
        assignment: ""
      },
      {
        id: 'cnn-rnn',
        title: 'CNNs & RNNs',
        duration: '6:30',
        videoType: 'general',
        content: "Images and Sequences.",
        captions: ["Convolutions.", "Recurrent loops."],
        quiz: [],
        assignment: ""
      },
      {
        id: 'transformers',
        title: 'Transformers',
        duration: '8:00',
        videoType: 'network',
        content: "Attention mechanism.",
        captions: ["Self-attention.", "Parallelization."],
        quiz: [],
        assignment: ""
      }
    ]
  }
];

// Helper function to get lesson by chapter and lesson ID
export const getLesson = (chapterId: string, lessonId: string): Lesson | null => {
  const chapter = courseCurriculum.find(c => c.id === chapterId);
  if (!chapter) return null;
  const lesson = chapter.lessons.find(l => l.id === lessonId);
  return lesson || null;
};

// Helper function to get chapter by ID
export const getChapter = (chapterId: string): Chapter | null => {
  return courseCurriculum.find(c => c.id === chapterId) || null;
};

// Helper function to get all lessons
export const getAllLessons = (): Lesson[] => {
  return courseCurriculum.flatMap(c => c.lessons);
};

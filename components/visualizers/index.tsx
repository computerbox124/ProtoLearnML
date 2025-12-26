'use client';

import React from 'react';
import { SvgFrame } from './SvgFrame';
import { VisualizerContainer } from './VisualizerContainer';
import { GenericViz } from './GenericViz';
import { interpolate } from '@/lib/utils/math';
import type { VisualizerType } from '@/types';

interface VisualizerProps {
  type: VisualizerType | string;
  progress: number;
  isPlaying?: boolean;
  isFullScreen?: boolean;
}

// All visualizer components
const VectorOpsViz = ({ p }: { p: number }) => (
  <SvgFrame>
    <defs>
      <marker id="head-blue" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
        <path d="M0,0 L0,6 L9,3 z" fill="#3b82f6" />
      </marker>
      <marker id="head-red" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
        <path d="M0,0 L0,6 L9,3 z" fill="#ef4444" />
      </marker>
    </defs>
    <path d="M50,250 L350,250 M50,50 L50,250" stroke="#334155" strokeWidth="2" />
    <line x1="50" y1="250" x2="250" y2="250" stroke="#3b82f6" strokeWidth="4" markerEnd="url(#head-blue)" style={{ opacity: p > 8 ? 1 : 0 }} />
    <text x="150" y="270" fill="#3b82f6" fontSize="14" opacity={p > 8 ? 1 : 0}>A</text>
    <line x1="50" y1="250" x2="200" y2="100" stroke="#ef4444" strokeWidth="4" markerEnd="url(#head-red)" style={{ opacity: p > 20 ? 1 : 0 }} />
    <text x="100" y="150" fill="#ef4444" fontSize="14" opacity={p > 20 ? 1 : 0}>B</text>
    {p > 45 && <text x="250" y="50" fill="white" fontSize="16" fontWeight="bold">A · B = |A||B|cos(θ)</text>}
  </SvgFrame>
);

const NormsViz = ({ p }: { p: number }) => (
  <SvgFrame>
    <g transform="translate(200, 150)">
      <line x1="-100" y1="0" x2="100" y2="0" stroke="#334155" />
      <line x1="0" y1="-100" x2="0" y2="100" stroke="#334155" />
      {p < 50 ? (
        <circle r="60" stroke="#22c55e" fill="none" strokeWidth="3" />
      ) : (
        <polygon points="0,-60 60,0 0,60 -60,0" stroke="#facc15" fill="none" strokeWidth="3" />
      )}
      <text x="0" y="90" textAnchor="middle" fill="white" fontSize="14">
        {p < 50 ? "L2 (Circle)" : "L1 (Diamond)"}
      </text>
    </g>
  </SvgFrame>
);

const ProjectionViz = ({ p }: { p: number }) => (
  <SvgFrame>
    <line x1="50" y1="250" x2="350" y2="250" stroke="#3b82f6" strokeWidth="3" />
    <text x="360" y="255" fill="#3b82f6">A</text>
    <line x1="50" y1="250" x2="200" y2="100" stroke="#ef4444" strokeWidth="3" />
    <text x="190" y="90" fill="#ef4444">B</text>
    {p > 30 && <line x1="200" y1="100" x2="200" y2="250" stroke="#94a3b8" strokeDasharray="4,4" />}
    {p > 50 && <line x1="50" y1="250" x2="200" y2="250" stroke="#22c55e" strokeWidth="5" opacity="0.8" />}
    <text x="125" y="270" fill="#22c55e" fontSize="12" opacity={p > 50 ? 1 : 0}>proj_A(B)</text>
  </SvgFrame>
);

const MatrixTransformViz = ({ p }: { p: number }) => {
  const rot = p > 30 && p < 60 ? interpolate(p, 30, 60, 0, 45) : 0;
  const skw = p > 60 ? interpolate(p, 60, 90, 0, 30) : 0;
  return (
    <SvgFrame>
      <g transform="translate(200, 150)">
        <g style={{ transform: `rotate(${rot}deg) skewX(${skw}deg)`, transition: 'transform 0.1s' }}>
          <rect x="-60" y="-60" width="120" height="120" stroke="rgba(255,255,255,0.2)" fill="none" />
          <line x1="0" y1="0" x2="50" y2="0" stroke="#ef4444" strokeWidth="4" />
          <line x1="0" y1="0" x2="0" y2="-50" stroke="#3b82f6" strokeWidth="4" />
          <text x="60" y="0" fill="#ef4444" fontSize="14" fontWeight="bold">i</text>
          <text x="0" y="-60" fill="#3b82f6" fontSize="14" fontWeight="bold">j</text>
          {p > 80 && <circle cx="50" cy="-50" r="5" fill="#facc15" />}
        </g>
      </g>
      {p > 30 && p < 60 && <text x="200" y="280" textAnchor="middle" fill="white" fontSize="14">Rotation</text>}
      {p > 60 && <text x="200" y="280" textAnchor="middle" fill="white" fontSize="14">Shear (Skew)</text>}
    </SvgFrame>
  );
};

// Additional visualizers
const ProbabilityViz = ({ p }: { p: number }) => (
  <SvgFrame>
    <path d={`M 50,250 Q ${200+Math.sin(p/10)*50},50 350,250`} fill="rgba(59,130,246,0.3)" stroke="#3b82f6" strokeWidth="2" />
    <line x1="50" y1="250" x2="350" y2="250" stroke="white" />
  </SvgFrame>
);

const NeuralNetViz = ({ p }: { p: number }) => (
  <SvgFrame>
    <circle cx="100" cy="100" r="10" fill="#3b82f6" />
    <circle cx="100" cy="200" r="10" fill="#3b82f6" />
    <circle cx="300" cy="150" r="10" fill="#22c55e" />
    <line x1="110" y1="100" x2="290" y2="150" stroke="white" opacity="0.5" />
    <line x1="110" y1="200" x2="290" y2="150" stroke="white" opacity="0.5" />
    <circle r="5" fill="#facc15">
      <animateMotion dur="1s" repeatCount="indefinite" path="M110,100 L290,150" />
    </circle>
    <text x="200" y="250" textAnchor="middle" fill="white">Feed Forward</text>
  </SvgFrame>
);

const TreeViz = ({ p }: { p: number }) => (
  <SvgFrame>
    <circle cx="200" cy="50" r="15" fill="#3b82f6" />
    <line x1="200" y1="65" x2="150" y2="120" stroke="white" />
    <line x1="200" y1="65" x2="250" y2="120" stroke="white" />
    <circle cx="150" cy="120" r="15" fill="#ef4444" />
    <circle cx="250" cy="120" r="15" fill="#22c55e" />
    <text x="200" y="200" textAnchor="middle" fill="white">Splitting Logic</text>
  </SvgFrame>
);

const LossViz = ({ p }: { p: number }) => (
  <SvgFrame>
    {p < 50 ? (
      <g>
        <line x1="50" y1="200" x2="350" y2="50" stroke="#3b82f6" strokeWidth="2" />
        <line x1="100" y1="180" x2="100" y2="150" stroke="#ef4444" strokeWidth="3" />
        <text x="200" y="250" textAnchor="middle" fill="white">MSE (Residuals)</text>
      </g>
    ) : (
      <g>
        <path d="M 50,50 Q 100,200 350,200" fill="none" stroke="#ef4444" strokeWidth="3" />
        <text x="200" y="250" textAnchor="middle" fill="white">Cross-Entropy</text>
      </g>
    )}
  </SvgFrame>
);

const TensorsViz = ({ p }: { p: number }) => (
  <SvgFrame>
    <g transform="translate(150,100)">
      {p < 25 ? (
        <circle r="8" fill="#ef4444" />
      ) : p < 50 ? (
        <rect width="100" height="10" fill="#3b82f6" />
      ) : p < 75 ? (
        <rect width="60" height="60" fill="none" stroke="#22c55e" strokeWidth="2" />
      ) : (
        <g>
          <rect x="10" y="10" width="60" height="60" fill="#a855f7" opacity="0.5" />
          <rect width="60" height="60" fill="none" stroke="#a855f7" strokeWidth="2" />
        </g>
      )}
      <text x="30" y="90" fill="white">
        {p < 25 ? "Scalar" : p < 50 ? "Vector" : p < 75 ? "Matrix" : "Tensor"}
      </text>
    </g>
  </SvgFrame>
);

const DeterminantViz = ({ p }: { p: number }) => (
  <SvgFrame>
    <g transform="translate(200,150)">
      <rect x="0" y="0" width={50 + p} height={50 - p * 0.2} fill="rgba(34,197,94,0.5)" stroke="#22c55e" strokeWidth="2" />
      <text x="10" y="30" fill="white" fontSize="10">Area</text>
    </g>
    <text x="200" y="250" textAnchor="middle" fill="white">Det = Scaling Factor</text>
  </SvgFrame>
);

const EncodingViz = ({ p }: { p: number }) => (
  <SvgFrame>
    <text x="100" y="150" fill="white" fontSize="16">Apple</text>
    <line x1="150" y1="150" x2="250" y2="150" stroke="white" />
    <text x="300" y="150" fill="#facc15" fontSize="16">{p < 50 ? "1" : "[1,0,0]"}</text>
    <text x="200" y="200" textAnchor="middle" fill="#94a3b8" fontSize="12">{p < 50 ? "Label" : "One-Hot"}</text>
  </SvgFrame>
);

const ScalingViz = ({ p }: { p: number }) => (
  <SvgFrame>
    <circle cx="50" cy="50" r="5" fill="white" />
    <text x="50" y="70" fill="gray" fontSize="10">Raw</text>
    <circle cx="350" cy="250" r="5" fill="white" />
    {p > 50 && <rect x="150" y="100" width="100" height="100" stroke="#22c55e" fill="none" />}
    <text x="200" y="280" textAnchor="middle" fill="#22c55e" opacity={p > 50 ? 1 : 0}>Normalized [0,1]</text>
  </SvgFrame>
);

const DescentViz = ({ p }: { p: number }) => (
  <SvgFrame>
    <path d="M50,50 Q200,300 350,50" fill="none" stroke="white" strokeWidth="2" />
    <circle r="8" fill="#facc15">
      <animateMotion dur="2s" repeatCount="indefinite" path="M50,50 Q200,300 350,50" />
    </circle>
    <text x="200" y="250" textAnchor="middle" fill="white">Finding Minimum</text>
  </SvgFrame>
);

const ActivationViz = ({ p }: { p: number }) => (
  <SvgFrame>
    <line x1="200" y1="50" x2="200" y2="250" stroke="#334155" strokeWidth="2" />
    <line x1="50" y1="150" x2="350" y2="150" stroke="#334155" strokeWidth="2" />
    <polyline points="50,150 200,150 350,50" fill="none" stroke="#facc15" strokeWidth="4" />
    <text x="200" y="280" textAnchor="middle" fill="#facc15">ReLU (Non-Linear)</text>
  </SvgFrame>
);

// Visualizer registry
const VISUALIZER_COMPONENTS: Record<string, React.ComponentType<{ p: number }>> = {
  'vector-ops': VectorOpsViz,
  'norms': NormsViz,
  'projection': ProjectionViz,
  'matrix-transform': MatrixTransformViz,
  'tensors': TensorsViz,
  'determinant': DeterminantViz,
  'encoding': EncodingViz,
  'scaling': ScalingViz,
  'probability': ProbabilityViz,
  'network': NeuralNetViz,
  'tree': TreeViz,
  'loss-functions': LossViz,
  'regression': LossViz,
  'descent': DescentViz,
  'activation': ActivationViz,
  'chart': ProbabilityViz,
  'general': NeuralNetViz,
  // More visualizers can be added here
};

export const Visualizer = ({ type, progress, isPlaying, isFullScreen = false }: VisualizerProps) => {
  const Component = VISUALIZER_COMPONENTS[type] || (() => <GenericViz type={type} />);
  const label = type.toUpperCase().replace(/-/g, ' ');
  
  return (
    <VisualizerContainer label={label} isFullScreen={isFullScreen}>
      <Component p={progress} />
    </VisualizerContainer>
  );
};

import { SvgFrame } from '../SvgFrame';

interface VectorOpsVizProps {
  p: number;
}

export const VectorOpsViz = ({ p }: VectorOpsVizProps) => (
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

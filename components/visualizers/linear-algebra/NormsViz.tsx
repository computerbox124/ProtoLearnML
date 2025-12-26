import { SvgFrame } from '../SvgFrame';

interface NormsVizProps {
  p: number;
}

export const NormsViz = ({ p }: NormsVizProps) => (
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

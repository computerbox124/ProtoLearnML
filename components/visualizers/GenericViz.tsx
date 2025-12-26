import { Activity } from 'lucide-react';

interface GenericVizProps {
  type: string;
}

export const GenericViz = ({ type }: GenericVizProps) => (
  <div className="flex flex-col items-center gap-4 animate-pulse">
    <Activity size={48} className="text-blue-500" />
    <span className="text-slate-400 font-mono text-sm uppercase">{type}</span>
  </div>
);

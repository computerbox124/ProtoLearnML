export const parseDurationToSeconds = (durationStr: string): number => {
  if (!durationStr) return 0;
  const [min, sec] = durationStr.split(':').map(Number);
  return min * 60 + sec;
};

export const formatSeconds = (seconds: number): string => {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
};

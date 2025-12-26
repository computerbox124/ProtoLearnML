export const interpolate = (val: number, start: number, end: number, valS: number, valE: number): number => {
  if (val < start) return valS;
  if (val > end) return valE;
  return valS + (valE - valS) * ((val - start) / (end - start));
};

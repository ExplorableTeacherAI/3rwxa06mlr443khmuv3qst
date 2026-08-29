/** Small helpers for showing exact fractions in the lesson visuals */
const greatestCommonDivisor = (a: number, b: number): number =>
    b === 0 ? Math.abs(a) : greatestCommonDivisor(b, a % b);

export const formatFraction = (numerator: number, denominator: number): string => {
    if (denominator === 0) return "undefined";
    const sign = numerator * denominator < 0 ? "-" : "";
    const top = Math.abs(numerator);
    const bottom = Math.abs(denominator);
    const divisor = greatestCommonDivisor(top, bottom) || 1;
    const reducedTop = top / divisor;
    const reducedBottom = bottom / divisor;
    if (reducedTop === 0) return "0";
    if (reducedBottom === 1) return `${sign}${reducedTop}`;
    return `${sign}${reducedTop}/${reducedBottom}`;
};

/** Wrap negative values in brackets so substitutions read correctly */
export const bracketed = (value: number): string => (value < 0 ? `(${value})` : `${value}`);

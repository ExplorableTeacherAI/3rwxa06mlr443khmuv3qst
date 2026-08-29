export interface GridOptions {
    xMin?: number;
    xMax?: number;
    yMin?: number;
    yMax?: number;
    unit?: number;
    padLeft?: number;
    padRight?: number;
    padTop?: number;
    padBottom?: number;
}

export interface Grid {
    xMin: number;
    xMax: number;
    yMin: number;
    yMax: number;
    unit: number;
    padLeft: number;
    padTop: number;
    plotWidth: number;
    plotHeight: number;
    viewWidth: number;
    viewHeight: number;
    toScreenX: (x: number) => number;
    toScreenY: (y: number) => number;
    /** Convert a pointer position into snapped, clamped grid coordinates */
    fromPointer: (
        clientX: number,
        clientY: number,
        rect: DOMRect,
    ) => { x: number; y: number };
    contains: (x: number, y: number) => boolean;
}

export const createGrid = (options: GridOptions = {}): Grid => {
    const xMin = options.xMin ?? 0;
    const xMax = options.xMax ?? 8;
    const yMin = options.yMin ?? 0;
    const yMax = options.yMax ?? 8;
    const unit = options.unit ?? 42;
    const padLeft = options.padLeft ?? 46;
    const padRight = options.padRight ?? 32;
    const padTop = options.padTop ?? 26;
    const padBottom = options.padBottom ?? 42;

    const plotWidth = (xMax - xMin) * unit;
    const plotHeight = (yMax - yMin) * unit;
    const toScreenX = (x: number) => padLeft + (x - xMin) * unit;
    const toScreenY = (y: number) => padTop + (yMax - y) * unit;

    return {
        xMin,
        xMax,
        yMin,
        yMax,
        unit,
        padLeft,
        padTop,
        plotWidth,
        plotHeight,
        viewWidth: padLeft + plotWidth + padRight,
        viewHeight: padTop + plotHeight + padBottom,
        toScreenX,
        toScreenY,
        fromPointer: (clientX, clientY, rect) => {
            const scale = rect.width / (padLeft + plotWidth + padRight);
            const rawX = xMin + (clientX - rect.left - scale * padLeft) / (scale * unit);
            const rawY = yMax - (clientY - rect.top - scale * padTop) / (scale * unit);
            return {
                x: Math.max(xMin, Math.min(xMax, Math.round(rawX))),
                y: Math.max(yMin, Math.min(yMax, Math.round(rawY))),
            };
        },
        contains: (x, y) => x >= xMin && x <= xMax && y >= yMin && y <= yMax,
    };
};


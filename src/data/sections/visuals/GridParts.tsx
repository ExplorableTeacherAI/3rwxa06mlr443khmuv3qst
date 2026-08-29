import { type ReactElement } from "react";
import { type Grid } from "./coordinateGrid";

const range = (from: number, to: number) =>
    Array.from({ length: to - from + 1 }, (_, index) => from + index);

/** Grid background: shaded plot area, grid lines, axis lines and number labels */
export const GridBackdrop = ({
    grid,
    labelStep = 1,
}: {
    grid: Grid;
    labelStep?: number;
}): ReactElement => {
    const xs = range(grid.xMin, grid.xMax);
    const ys = range(grid.yMin, grid.yMax);
    const axisY = grid.yMin <= 0 && grid.yMax >= 0 ? 0 : grid.yMin;
    const axisX = grid.xMin <= 0 && grid.xMax >= 0 ? 0 : grid.xMin;

    return (
        <g>
            <rect
                x={grid.padLeft}
                y={grid.padTop}
                width={grid.plotWidth}
                height={grid.plotHeight}
                fill="#f8fafc"
                stroke="#cbd5e1"
            />
            {xs.map((x) => (
                <line
                    key={`grid-column-${x}`}
                    x1={grid.toScreenX(x)}
                    y1={grid.padTop}
                    x2={grid.toScreenX(x)}
                    y2={grid.padTop + grid.plotHeight}
                    stroke="#e2e8f0"
                />
            ))}
            {ys.map((y) => (
                <line
                    key={`grid-row-${y}`}
                    x1={grid.padLeft}
                    y1={grid.toScreenY(y)}
                    x2={grid.padLeft + grid.plotWidth}
                    y2={grid.toScreenY(y)}
                    stroke="#e2e8f0"
                />
            ))}
            <line
                x1={grid.padLeft}
                y1={grid.toScreenY(axisY)}
                x2={grid.padLeft + grid.plotWidth}
                y2={grid.toScreenY(axisY)}
                stroke="#94a3b8"
                strokeWidth={1.5}
            />
            <line
                x1={grid.toScreenX(axisX)}
                y1={grid.padTop}
                x2={grid.toScreenX(axisX)}
                y2={grid.padTop + grid.plotHeight}
                stroke="#94a3b8"
                strokeWidth={1.5}
            />
            {xs
                .filter((x) => x % labelStep === 0)
                .map((x) => (
                    <text
                        key={`label-x-${x}`}
                        x={grid.toScreenX(x)}
                        y={grid.padTop + grid.plotHeight + 20}
                        textAnchor="middle"
                        fontSize="12"
                        fill="#64748b"
                    >
                        {x}
                    </text>
                ))}
            {ys
                .filter((y) => y % labelStep === 0)
                .map((y) => (
                    <text
                        key={`label-y-${y}`}
                        x={grid.padLeft - 10}
                        y={grid.toScreenY(y) + 4}
                        textAnchor="end"
                        fontSize="12"
                        fill="#64748b"
                    >
                        {y}
                    </text>
                ))}
        </g>
    );
};

/** A draggable labelled point */
export const GridPoint = ({
    grid,
    x,
    y,
    color,
    label,
    onPointerDown,
    radius = 9,
}: {
    grid: Grid;
    x: number;
    y: number;
    color: string;
    label?: string;
    onPointerDown?: () => void;
    radius?: number;
}): ReactElement => (
    <g>
        <circle
            cx={grid.toScreenX(x)}
            cy={grid.toScreenY(y)}
            r={radius}
            fill={color}
            stroke="#ffffff"
            strokeWidth={2}
            style={{ cursor: onPointerDown ? "grab" : "default" }}
            onPointerDown={onPointerDown}
        />
        {label && (
            <text
                x={grid.toScreenX(x)}
                y={grid.toScreenY(y) - radius - 6}
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fill={color}
            >
                {label}
            </text>
        )}
    </g>
);

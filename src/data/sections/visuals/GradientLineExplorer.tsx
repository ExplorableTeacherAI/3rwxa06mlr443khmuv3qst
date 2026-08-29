import { useRef, useState } from "react";
import { useVar, useSetVar } from "@/stores";
import { createGrid } from "./coordinateGrid";
import { GridBackdrop, GridPoint } from "./GridParts";
import { bracketed, formatFraction } from "./fraction";

const grid = createGrid({ xMin: -6, xMax: 6, yMin: -6, yMax: 6, unit: 30 });

const COLOR_A = "#2563eb";
const COLOR_B = "#db2777";
const COLOR_LINE = "#0f766e";
const COLOR_RUN = "#0284c7";
const COLOR_RISE = "#ea580c";

export const GradientLineExplorer = () => {
    const ax = useVar("linePointAx", -4) as number;
    const ay = useVar("linePointAy", 3) as number;
    const bx = useVar("linePointBx", 2) as number;
    const by = useVar("linePointBy", -3) as number;
    const setVar = useSetVar();

    const svgRef = useRef<SVGSVGElement | null>(null);
    const [dragging, setDragging] = useState<"A" | "B" | null>(null);

    const run = bx - ax;
    const rise = by - ay;
    const isVertical = run === 0;
    const gradientText = isVertical ? "undefined" : formatFraction(rise, run);
    const interceptText = isVertical ? "—" : formatFraction(ay * run - rise * ax, run);

    const moveTo = (event: React.PointerEvent<SVGSVGElement>) => {
        if (!dragging || !svgRef.current) return;
        const point = grid.fromPointer(
            event.clientX,
            event.clientY,
            svgRef.current.getBoundingClientRect(),
        );
        if (dragging === "A") {
            setVar("linePointAx", point.x);
            setVar("linePointAy", point.y);
        } else {
            setVar("linePointBx", point.x);
            setVar("linePointBy", point.y);
        }
    };

    // Line drawn right across the grid
    const slope = isVertical ? 0 : rise / run;
    const lineStart = { x: grid.xMin, y: ay + slope * (grid.xMin - ax) };
    const lineEnd = { x: grid.xMax, y: ay + slope * (grid.xMax - ax) };

    const equationText = isVertical
        ? `x = ${ax}`
        : `y = ${gradientText === "1" ? "" : gradientText === "-1" ? "-" : gradientText}x${
              interceptText === "0"
                  ? ""
                  : interceptText.startsWith("-")
                    ? ` − ${interceptText.slice(1)}`
                    : ` + ${interceptText}`
          }`;

    return (
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
            <div className="lg:w-[54%]">
                <svg
                    ref={svgRef}
                    viewBox={`0 0 ${grid.viewWidth} ${grid.viewHeight}`}
                    style={{ width: "100%", height: "auto", touchAction: "none" }}
                    onPointerMove={moveTo}
                    onPointerUp={() => setDragging(null)}
                    onPointerLeave={() => setDragging(null)}
                >
                    <defs>
                        <clipPath id="gradient-plot-clip">
                            <rect
                                x={grid.padLeft}
                                y={grid.padTop}
                                width={grid.plotWidth}
                                height={grid.plotHeight}
                            />
                        </clipPath>
                    </defs>

                    <GridBackdrop grid={grid} labelStep={2} />

                    <g clipPath="url(#gradient-plot-clip)">
                        {isVertical ? (
                            <line
                                x1={grid.toScreenX(ax)}
                                y1={grid.padTop}
                                x2={grid.toScreenX(ax)}
                                y2={grid.padTop + grid.plotHeight}
                                stroke={COLOR_LINE}
                                strokeWidth={2.5}
                            />
                        ) : (
                            <line
                                x1={grid.toScreenX(lineStart.x)}
                                y1={grid.toScreenY(lineStart.y)}
                                x2={grid.toScreenX(lineEnd.x)}
                                y2={grid.toScreenY(lineEnd.y)}
                                stroke={COLOR_LINE}
                                strokeWidth={2.5}
                            />
                        )}

                        {/* run step */}
                        {run !== 0 && (
                            <line
                                x1={grid.toScreenX(ax)}
                                y1={grid.toScreenY(ay)}
                                x2={grid.toScreenX(bx)}
                                y2={grid.toScreenY(ay)}
                                stroke={COLOR_RUN}
                                strokeWidth={3}
                            />
                        )}
                        {/* rise step */}
                        {rise !== 0 && (
                            <line
                                x1={grid.toScreenX(bx)}
                                y1={grid.toScreenY(ay)}
                                x2={grid.toScreenX(bx)}
                                y2={grid.toScreenY(by)}
                                stroke={COLOR_RISE}
                                strokeWidth={3}
                            />
                        )}
                    </g>

                    {run !== 0 && (
                        <text
                            x={grid.toScreenX((ax + bx) / 2)}
                            y={grid.toScreenY(ay) + (rise < 0 ? -8 : 16)}
                            textAnchor="middle"
                            fontSize="12"
                            fontWeight="600"
                            fill={COLOR_RUN}
                        >
                            run {run > 0 ? `+${run}` : run}
                        </text>
                    )}
                    {rise !== 0 && (
                        <text
                            x={grid.toScreenX(bx) + (bx >= ax ? 8 : -8)}
                            y={grid.toScreenY((ay + by) / 2)}
                            textAnchor={bx >= ax ? "start" : "end"}
                            fontSize="12"
                            fontWeight="600"
                            fill={COLOR_RISE}
                        >
                            rise {rise > 0 ? `+${rise}` : rise}
                        </text>
                    )}

                    <GridPoint
                        grid={grid}
                        x={ax}
                        y={ay}
                        color={COLOR_A}
                        label={`A (${ax}, ${ay})`}
                        onPointerDown={() => setDragging("A")}
                    />
                    <GridPoint
                        grid={grid}
                        x={bx}
                        y={by}
                        color={COLOR_B}
                        label={`B (${bx}, ${by})`}
                        onPointerDown={() => setDragging("B")}
                    />
                </svg>
                <div className="mt-1 text-center text-xs text-slate-500">
                    Drag A or B anywhere, including into the negative quarters.
                </div>
            </div>

            <div className="space-y-3 lg:w-[46%]">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Gradient, with every sign shown
                    </div>
                    <div className="font-mono text-sm text-orange-700">
                        rise = {bracketed(by)} − {bracketed(ay)} = {rise}
                    </div>
                    <div className="font-mono text-sm text-sky-700">
                        run = {bracketed(bx)} − {bracketed(ax)} = {run}
                    </div>
                    <div className="mt-2 font-mono text-base text-slate-900">
                        m = rise ÷ run = {rise} ÷ {run} = {gradientText}
                    </div>
                    <div className="mt-2 text-xs text-slate-600">
                        {isVertical
                            ? "The run is 0 here, and dividing by 0 is not allowed — a vertical line has no gradient."
                            : rise * run < 0
                              ? "One step is negative, so the gradient is negative and the line runs downhill."
                              : "Both steps have the same sign, so the gradient is positive and the line runs uphill."}
                    </div>
                </div>

                <div className="rounded-xl border border-teal-200 bg-teal-50 p-4">
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-teal-700">
                        The line's equation
                    </div>
                    <div className="font-mono text-base text-teal-900">{equationText}</div>
                    <div className="mt-2 text-xs text-teal-800">
                        {isVertical
                            ? "A vertical line cannot be written as y = mx + c."
                            : `Gradient m = ${gradientText}, and the line crosses the y-axis at ${interceptText}.`}
                    </div>
                </div>
            </div>
        </div>
    );
};

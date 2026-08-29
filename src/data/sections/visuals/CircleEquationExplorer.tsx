import { useRef, useState } from "react";
import { useVar, useSetVar } from "@/stores";
import { createGrid } from "./coordinateGrid";
import { GridBackdrop, GridPoint } from "./GridParts";

const grid = createGrid({ xMin: -6, xMax: 6, yMin: -6, yMax: 6, unit: 30 });

const COLOR_CENTRE = "#7c3aed";
const COLOR_HANDLE = "#db2777";
const COLOR_CIRCLE = "#0f766e";

/** (x - a) with the sign folded in, so a = -3 shows as (x + 3) */
const bracketTerm = (variable: string, value: number) =>
    value === 0 ? `${variable}²` : `(${variable} ${value > 0 ? "−" : "+"} ${Math.abs(value)})²`;

export const CircleEquationExplorer = () => {
    const centreX = useVar("circleCentreX", 1) as number;
    const centreY = useVar("circleCentreY", -1) as number;
    const radius = useVar("circleRadius", 3) as number;
    const setVar = useSetVar();

    const svgRef = useRef<SVGSVGElement | null>(null);
    const [dragging, setDragging] = useState<"centre" | "radius" | null>(null);

    const moveTo = (event: React.PointerEvent<SVGSVGElement>) => {
        if (!dragging || !svgRef.current) return;
        const point = grid.fromPointer(
            event.clientX,
            event.clientY,
            svgRef.current.getBoundingClientRect(),
        );
        if (dragging === "centre") {
            setVar("circleCentreX", Math.max(-5, Math.min(5, point.x)));
            setVar("circleCentreY", Math.max(-5, Math.min(5, point.y)));
            return;
        }
        const pulled = Math.round(
            Math.sqrt((point.x - centreX) ** 2 + (point.y - centreY) ** 2),
        );
        setVar("circleRadius", Math.max(1, Math.min(6, pulled)));
    };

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
                        <clipPath id="circle-plot-clip">
                            <rect
                                x={grid.padLeft}
                                y={grid.padTop}
                                width={grid.plotWidth}
                                height={grid.plotHeight}
                            />
                        </clipPath>
                    </defs>

                    <GridBackdrop grid={grid} labelStep={2} />

                    <g clipPath="url(#circle-plot-clip)">
                        <circle
                            cx={grid.toScreenX(centreX)}
                            cy={grid.toScreenY(centreY)}
                            r={radius * grid.unit}
                            fill="rgba(15, 118, 110, 0.08)"
                            stroke={COLOR_CIRCLE}
                            strokeWidth={2.5}
                        />
                        <line
                            x1={grid.toScreenX(centreX)}
                            y1={grid.toScreenY(centreY)}
                            x2={grid.toScreenX(centreX + radius)}
                            y2={grid.toScreenY(centreY)}
                            stroke={COLOR_HANDLE}
                            strokeWidth={2.5}
                        />
                        <text
                            x={grid.toScreenX(centreX + radius / 2)}
                            y={grid.toScreenY(centreY) - 8}
                            textAnchor="middle"
                            fontSize="12"
                            fontWeight="600"
                            fill={COLOR_HANDLE}
                        >
                            r = {radius}
                        </text>
                    </g>

                    <GridPoint
                        grid={grid}
                        x={centreX}
                        y={centreY}
                        color={COLOR_CENTRE}
                        label={`centre (${centreX}, ${centreY})`}
                        onPointerDown={() => setDragging("centre")}
                    />
                    {grid.contains(centreX + radius, centreY) && (
                        <GridPoint
                            grid={grid}
                            x={centreX + radius}
                            y={centreY}
                            color={COLOR_HANDLE}
                            radius={7}
                            onPointerDown={() => setDragging("radius")}
                        />
                    )}
                </svg>
                <div className="mt-1 text-center text-xs text-slate-500">
                    Drag the purple centre to move the circle, or the pink handle to change the radius.
                </div>
            </div>

            <div className="space-y-3 lg:w-[46%]">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                        This circle's equation
                    </div>
                    <div className="font-mono text-base text-slate-900">
                        {bracketTerm("x", centreX)} + {bracketTerm("y", centreY)} ={" "}
                        <span className="rounded bg-amber-100 px-1 text-amber-900">
                            {radius * radius}
                        </span>
                    </div>
                    <div className="mt-3 space-y-1 text-xs text-slate-600">
                        <div>
                            <span className="font-semibold text-violet-700">Centre ({centreX}, {centreY})</span>{" "}
                            sits inside the brackets, with its sign flipped.
                        </div>
                        <div>
                            <span className="font-semibold text-amber-700">
                                {radius} × {radius} = {radius * radius}
                            </span>{" "}
                            is the number on the right. It is r², never r.
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-teal-200 bg-teal-50 p-4">
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-teal-700">
                        Why it works
                    </div>
                    <div className="text-xs text-teal-900">
                        Every point on the ring is exactly {radius} units from ({centreX}, {centreY}).
                        Squaring the two gaps and adding them is the distance calculation from Part 1 —
                        here the total is locked at {radius * radius}.
                    </div>
                </div>
            </div>
        </div>
    );
};

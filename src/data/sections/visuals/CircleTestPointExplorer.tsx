import { useRef, useState } from "react";
import { useVar, useSetVar } from "@/stores";
import { createGrid } from "./coordinateGrid";
import { GridBackdrop, GridPoint } from "./GridParts";
import { bracketed } from "./fraction";

const grid = createGrid({ xMin: -6, xMax: 6, yMin: -6, yMax: 6, unit: 30 });

const COLOR_CENTRE = "#7c3aed";
const COLOR_HANDLE = "#db2777";
const COLOR_CIRCLE = "#0f766e";
const COLOR_TEST = "#ea580c";

/** (x - a) with the sign folded in, so a = -3 shows as (x + 3) */
const bracketTerm = (variable: string, value: number) =>
    value === 0 ? `${variable}²` : `(${variable} ${value > 0 ? "−" : "+"} ${Math.abs(value)})²`;

export const CircleTestPointExplorer = () => {
    const centreX = useVar("circleCentreX", 1) as number;
    const centreY = useVar("circleCentreY", -1) as number;
    const radius = useVar("circleRadius", 3) as number;
    const testX = useVar("circleTestPointX", 4) as number;
    const testY = useVar("circleTestPointY", 1) as number;
    const setVar = useSetVar();

    const svgRef = useRef<SVGSVGElement | null>(null);
    const [dragging, setDragging] = useState<"centre" | "radius" | "test" | null>(null);

    const gapX = testX - centreX;
    const gapY = testY - centreY;
    const total = gapX * gapX + gapY * gapY;
    const radiusSquared = radius * radius;
    const verdict = total === radiusSquared ? "on" : total < radiusSquared ? "inside" : "outside";

    const verdictStyle =
        verdict === "on"
            ? "bg-emerald-50 text-emerald-800 border-emerald-200"
            : verdict === "inside"
              ? "bg-sky-50 text-sky-800 border-sky-200"
              : "bg-orange-50 text-orange-900 border-orange-200";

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
        if (dragging === "test") {
            setVar("circleTestPointX", point.x);
            setVar("circleTestPointY", point.y);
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
                        <clipPath id="circle-test-plot-clip">
                            <rect
                                x={grid.padLeft}
                                y={grid.padTop}
                                width={grid.plotWidth}
                                height={grid.plotHeight}
                            />
                        </clipPath>
                    </defs>

                    <GridBackdrop grid={grid} labelStep={2} />

                    <g clipPath="url(#circle-test-plot-clip)">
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
                        <line
                            x1={grid.toScreenX(centreX)}
                            y1={grid.toScreenY(centreY)}
                            x2={grid.toScreenX(testX)}
                            y2={grid.toScreenY(testY)}
                            stroke={COLOR_TEST}
                            strokeWidth={2}
                            strokeDasharray="6 4"
                        />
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
                    <GridPoint
                        grid={grid}
                        x={testX}
                        y={testY}
                        color={COLOR_TEST}
                        label={`test point (${testX}, ${testY})`}
                        onPointerDown={() => setDragging("test")}
                    />
                </svg>
                <div className="mt-1 text-center text-xs text-slate-500">
                    Drag the orange test point. The purple centre and pink handle move the circle itself.
                </div>
            </div>

            <div className="space-y-3 lg:w-[46%]">
                <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-lg shadow-slate-200/70">
                    <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Testing ({testX}, {testY}) against the circle
                    </div>
                    <div className="font-mono text-sm text-slate-900">
                        {bracketTerm("x", centreX)} + {bracketTerm("y", centreY)} ={" "}
                        <span className="rounded bg-amber-100 px-1 text-amber-900">
                            {radiusSquared}
                        </span>
                    </div>
                    <div className="mt-3 space-y-1 font-mono text-sm text-slate-700">
                        <div>
                            put the point in: ({bracketed(testX)} − {bracketed(centreX)})² + (
                            {bracketed(testY)} − {bracketed(centreY)})²
                        </div>
                        <div>
                            = {gapX}² + {gapY}² = {gapX * gapX} + {gapY * gapY} = {total}
                        </div>
                    </div>
                    <div className={`mt-3 rounded-lg border px-3 py-2 text-sm ${verdictStyle}`}>
                        {total} {verdict === "on" ? "=" : verdict === "inside" ? "<" : ">"}{" "}
                        {radiusSquared}, so the point is{" "}
                        <span className="font-semibold">{verdict}</span> the circle.
                    </div>
                </div>

                <div className="rounded-xl border border-teal-200 bg-teal-50 p-4">
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-teal-700">
                        What the equation is saying
                    </div>
                    <div className="text-xs text-teal-900">
                        The left side is the squared distance from ({centreX}, {centreY}). The circle
                        is every point where that total hits exactly {radius} × {radius} ={" "}
                        {radiusSquared} — which is why the right-hand side holds r², not r.
                    </div>
                </div>
            </div>
        </div>
    );
};

import { useRef, useState } from "react";
import { Button } from "@/components/atoms";
import { useVar, useSetVar } from "@/stores";
import { createGrid } from "./coordinateGrid";
import { GridBackdrop, GridPoint } from "./GridParts";

const grid = createGrid({ xMin: 0, xMax: 8, yMin: 0, yMax: 8, unit: 42 });

const COLOR_A = "#2563eb";
const COLOR_B = "#db2777";
const COLOR_LINE = "#059669";

const round2 = (value: number) => Math.round(value * 100) / 100;

export const DistanceStepExplorer = () => {
    const ax = useVar("distancePointAx", 1) as number;
    const ay = useVar("distancePointAy", 2) as number;
    const bx = useVar("distancePointBx", 5) as number;
    const by = useVar("distancePointBy", 5) as number;
    const setVar = useSetVar();

    const svgRef = useRef<SVGSVGElement | null>(null);
    const [dragging, setDragging] = useState<"A" | "B" | null>(null);
    const [step, setStep] = useState(0);

    const dx = bx - ax;
    const dy = by - ay;
    const sumOfSquares = dx * dx + dy * dy;
    const distance = Math.sqrt(sumOfSquares);

    const moveTo = (event: React.PointerEvent<SVGSVGElement>) => {
        if (!dragging || !svgRef.current) return;
        const point = grid.fromPointer(
            event.clientX,
            event.clientY,
            svgRef.current.getBoundingClientRect(),
        );
        if (dragging === "A") {
            setVar("distancePointAx", point.x);
            setVar("distancePointAy", point.y);
        } else {
            setVar("distancePointBx", point.x);
            setVar("distancePointBy", point.y);
        }
        setStep(0);
    };

    const workingLines: { text: string; note?: string }[] = [
        { text: `Across:  ${bx} − ${ax} = ${dx}` },
        { text: `Up:  ${by} − ${ay} = ${dy}` },
        { text: `Square each:  ${dx}² = ${dx * dx}   and   ${dy}² = ${dy * dy}` },
        {
            text: `Add them:  ${dx * dx} + ${dy * dy} = ${sumOfSquares}`,
            note: "Not the distance yet.",
        },
        {
            text: `Square root:  √${sumOfSquares} = ${round2(distance)}`,
            note: "This is the distance.",
        },
    ];

    return (
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
            <div className="lg:w-[58%]">
                <svg
                    ref={svgRef}
                    viewBox={`0 0 ${grid.viewWidth} ${grid.viewHeight}`}
                    style={{ width: "100%", height: "auto", touchAction: "none" }}
                    onPointerMove={moveTo}
                    onPointerUp={() => setDragging(null)}
                    onPointerLeave={() => setDragging(null)}
                >
                    <GridBackdrop grid={grid} />

                    <line
                        x1={grid.toScreenX(ax)}
                        y1={grid.toScreenY(ay)}
                        x2={grid.toScreenX(bx)}
                        y2={grid.toScreenY(ay)}
                        stroke="#94a3b8"
                        strokeWidth={2}
                        strokeDasharray="6 4"
                    />
                    <line
                        x1={grid.toScreenX(bx)}
                        y1={grid.toScreenY(ay)}
                        x2={grid.toScreenX(bx)}
                        y2={grid.toScreenY(by)}
                        stroke="#94a3b8"
                        strokeWidth={2}
                        strokeDasharray="6 4"
                    />
                    {dx !== 0 && (
                        <text
                            x={grid.toScreenX((ax + bx) / 2)}
                            y={grid.toScreenY(ay) + (by > ay ? 18 : -8)}
                            textAnchor="middle"
                            fontSize="12"
                            fill="#475569"
                        >
                            {Math.abs(dx)} across
                        </text>
                    )}
                    {dy !== 0 && (
                        <text
                            x={grid.toScreenX(bx) + (bx > ax ? 8 : -8)}
                            y={grid.toScreenY((ay + by) / 2)}
                            textAnchor={bx > ax ? "start" : "end"}
                            fontSize="12"
                            fill="#475569"
                        >
                            {Math.abs(dy)} up
                        </text>
                    )}

                    <line
                        x1={grid.toScreenX(ax)}
                        y1={grid.toScreenY(ay)}
                        x2={grid.toScreenX(bx)}
                        y2={grid.toScreenY(by)}
                        stroke={COLOR_LINE}
                        strokeWidth={3}
                    />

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
                    Drag either player to a new square on the map.
                </div>
            </div>

            <div className="lg:w-[42%]">
                <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-lg shadow-slate-200/70">
                    <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Working, one line at a time
                    </div>
                    <div className="space-y-2">
                        {workingLines.map((line, index) => (
                            <div
                                key={line.text}
                                className={`rounded-lg px-3 py-2 font-mono text-sm ${
                                    index < step
                                        ? "bg-slate-50 text-slate-800"
                                        : "bg-slate-50/60 text-slate-300"
                                }`}
                            >
                                {index < step ? line.text : "• • •"}
                                {index < step && line.note && (
                                    <div
                                        className={`mt-1 font-sans text-xs ${
                                            index === 3 ? "text-amber-700" : "text-emerald-700"
                                        }`}
                                    >
                                        {line.note}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                        <Button
                            size="lg"
                            className="rounded-full px-8 py-6 text-base font-semibold shadow-md"
                            onClick={() =>
                                setStep((current) => Math.min(current + 1, workingLines.length))
                            }
                            disabled={step >= workingLines.length}
                        >
                            {step === 0 ? "Start working" : "Next step"}
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            className="rounded-full px-6 py-6 text-base"
                            onClick={() => setStep(0)}
                        >
                            Reset
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

import { useRef, useState } from "react";
import { Button } from "@/components/atoms";
import { useVar, useSetVar } from "@/stores";
import { createGrid } from "./coordinateGrid";
import { GridBackdrop, GridPoint } from "./GridParts";

const grid = createGrid({ xMin: 0, xMax: 10, yMin: 0, yMax: 10, unit: 34 });

const COLOR_A = "#2563eb";
const COLOR_B = "#db2777";
const COLOR_GUESS = "#f59e0b";
const COLOR_TRUE = "#059669";

const format = (value: number) =>
    Number.isInteger(value) ? String(value) : value.toFixed(1);

export const MidpointGuessExplorer = () => {
    const ax = useVar("midpointPointAx", 2) as number;
    const ay = useVar("midpointPointAy", 1) as number;
    const bx = useVar("midpointPointBx", 6) as number;
    const by = useVar("midpointPointBy", 7) as number;
    const guessFraction = useVar("midpointGuessFraction", 0.25) as number;
    const setVar = useSetVar();

    const svgRef = useRef<SVGSVGElement | null>(null);
    const [dragging, setDragging] = useState<"A" | "B" | "guess" | null>(null);
    const [checked, setChecked] = useState(false);

    const guessX = ax + guessFraction * (bx - ax);
    const guessY = ay + guessFraction * (by - ay);
    const trueX = (ax + bx) / 2;
    const trueY = (ay + by) / 2;
    const offBy = Math.abs(guessFraction - 0.5);
    const isSpotOn = offBy <= 0.03;

    const moveTo = (event: React.PointerEvent<SVGSVGElement>) => {
        if (!dragging || !svgRef.current) return;
        const rect = svgRef.current.getBoundingClientRect();

        if (dragging === "guess") {
            // project the pointer onto the line from A to B
            const scale = rect.width / grid.viewWidth;
            const pointerX = grid.xMin + (event.clientX - rect.left - scale * grid.padLeft) / (scale * grid.unit);
            const pointerY = grid.yMax - (event.clientY - rect.top - scale * grid.padTop) / (scale * grid.unit);
            const dx = bx - ax;
            const dy = by - ay;
            const lengthSquared = dx * dx + dy * dy;
            if (lengthSquared === 0) return;
            const raw = ((pointerX - ax) * dx + (pointerY - ay) * dy) / lengthSquared;
            const snapped = Math.round(Math.max(0, Math.min(1, raw)) * 20) / 20;
            setVar("midpointGuessFraction", snapped);
            setChecked(false);
            return;
        }

        const point = grid.fromPointer(event.clientX, event.clientY, rect);
        if (dragging === "A") {
            setVar("midpointPointAx", point.x);
            setVar("midpointPointAy", point.y);
        } else {
            setVar("midpointPointBx", point.x);
            setVar("midpointPointBy", point.y);
        }
        setChecked(false);
    };

    return (
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
            <div className="lg:w-[56%]">
                <svg
                    ref={svgRef}
                    viewBox={`0 0 ${grid.viewWidth} ${grid.viewHeight}`}
                    style={{ width: "100%", height: "auto", touchAction: "none" }}
                    onPointerMove={moveTo}
                    onPointerUp={() => setDragging(null)}
                    onPointerLeave={() => setDragging(null)}
                >
                    <GridBackdrop grid={grid} labelStep={2} />

                    <line
                        x1={grid.toScreenX(ax)}
                        y1={grid.toScreenY(ay)}
                        x2={grid.toScreenX(bx)}
                        y2={grid.toScreenY(by)}
                        stroke="#94a3b8"
                        strokeWidth={2}
                    />

                    {checked && (
                        <GridPoint
                            grid={grid}
                            x={trueX}
                            y={trueY}
                            color={COLOR_TRUE}
                            radius={8}
                            label={`midpoint (${format(trueX)}, ${format(trueY)})`}
                        />
                    )}

                    <GridPoint
                        grid={grid}
                        x={guessX}
                        y={guessY}
                        color={COLOR_GUESS}
                        radius={7}
                        label={`your guess (${format(guessX)}, ${format(guessY)})`}
                        onPointerDown={() => setDragging("guess")}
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
                    Slide the amber marker to where you think the middle is, then check.
                </div>
            </div>

            <div className="space-y-3 lg:w-[44%]">
                <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-lg shadow-slate-200/70">
                    <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Your guess
                    </div>
                    <div className="font-mono text-base text-amber-600">
                        ({format(guessX)}, {format(guessY)})
                    </div>

                    {checked && (
                        <div className="mt-4 space-y-2">
                            <div
                                className={`rounded-lg px-3 py-2 text-sm ${
                                    isSpotOn
                                        ? "bg-emerald-50 text-emerald-800"
                                        : "bg-amber-50 text-amber-900"
                                }`}
                            >
                                {isSpotOn
                                    ? "Spot on — that is exactly halfway."
                                    : `Not quite: your marker sits nearer ${
                                          guessFraction < 0.5 ? "A" : "B"
                                      }. The green marker shows the true middle.`}
                            </div>
                            <div className="rounded-lg bg-slate-50 px-3 py-2 font-mono text-sm text-slate-800">
                                x: ({ax} + {bx}) ÷ 2 = {format(trueX)}
                            </div>
                            <div className="rounded-lg bg-slate-50 px-3 py-2 font-mono text-sm text-slate-800">
                                y: ({ay} + {by}) ÷ 2 = {format(trueY)}
                            </div>
                            <div className="rounded-lg bg-orange-50 px-3 py-2 text-xs text-orange-900">
                                Subtracting instead would give ({bx - ax}, {by - ay}) — that is the
                                gap between A and B, not a place between them.
                            </div>
                        </div>
                    )}

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                        <Button
                            size="lg"
                            className="rounded-full px-8 py-6 text-base font-semibold shadow-md"
                            onClick={() => setChecked(true)}
                            disabled={checked}
                        >
                            Check my guess
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            className="rounded-full px-6 py-6 text-base"
                            onClick={() => {
                                setVar("midpointGuessFraction", 0.25);
                                setChecked(false);
                            }}
                        >
                            Try again
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

import { useRef, useState } from "react";
import { useVar, useSetVar } from "@/stores";
import { createGrid } from "./coordinateGrid";
import { GridBackdrop, GridPoint } from "./GridParts";

const grid = createGrid({ xMin: 0, xMax: 10, yMin: 0, yMax: 10, unit: 34 });

const COLOR_A = "#2563eb";
const COLOR_B = "#db2777";
const COLOR_AVERAGE = "#059669";
const COLOR_SUBTRACT = "#ea580c";

const format = (value: number) =>
    Number.isInteger(value) ? String(value) : value.toFixed(1);

export const MidpointCompareExplorer = () => {
    const ax = useVar("midpointPointAx", 2) as number;
    const ay = useVar("midpointPointAy", 1) as number;
    const bx = useVar("midpointPointBx", 6) as number;
    const by = useVar("midpointPointBy", 7) as number;
    const setVar = useSetVar();

    const svgRef = useRef<SVGSVGElement | null>(null);
    const [dragging, setDragging] = useState<"A" | "B" | null>(null);

    const averageX = (ax + bx) / 2;
    const averageY = (ay + by) / 2;
    const subtractX = bx - ax;
    const subtractY = by - ay;
    const subtractOnMap = grid.contains(subtractX, subtractY);

    const moveTo = (event: React.PointerEvent<SVGSVGElement>) => {
        if (!dragging || !svgRef.current) return;
        const point = grid.fromPointer(
            event.clientX,
            event.clientY,
            svgRef.current.getBoundingClientRect(),
        );
        if (dragging === "A") {
            setVar("midpointPointAx", point.x);
            setVar("midpointPointAy", point.y);
        } else {
            setVar("midpointPointBx", point.x);
            setVar("midpointPointBy", point.y);
        }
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

                    {subtractOnMap && (
                        <GridPoint
                            grid={grid}
                            x={subtractX}
                            y={subtractY}
                            color={COLOR_SUBTRACT}
                            radius={7}
                            label={`subtracting (${subtractX}, ${subtractY})`}
                        />
                    )}

                    <GridPoint
                        grid={grid}
                        x={averageX}
                        y={averageY}
                        color={COLOR_AVERAGE}
                        radius={7}
                        label={`averaging (${format(averageX)}, ${format(averageY)})`}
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
                    Drag end A or end B and watch both answers move.
                </div>
            </div>

            <div className="space-y-3 lg:w-[44%]">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-emerald-700">
                        Averaging the coordinates
                    </div>
                    <div className="font-mono text-sm text-emerald-900">
                        x: ({ax} + {bx}) ÷ 2 = {format(averageX)}
                    </div>
                    <div className="font-mono text-sm text-emerald-900">
                        y: ({ay} + {by}) ÷ 2 = {format(averageY)}
                    </div>
                    <div className="mt-2 text-xs text-emerald-800">
                        Lands on the line between A and B, exactly halfway along.
                    </div>
                </div>

                <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-orange-700">
                        Subtracting the coordinates
                    </div>
                    <div className="font-mono text-sm text-orange-900">
                        x: {bx} − {ax} = {subtractX}
                    </div>
                    <div className="font-mono text-sm text-orange-900">
                        y: {by} − {ay} = {subtractY}
                    </div>
                    <div className="mt-2 text-xs text-orange-800">
                        {subtractOnMap
                            ? "Lands somewhere unrelated — this is the gap between A and B, not a place between them."
                            : "This one has fallen off the map altogether — subtracting gives a gap, not a place."}
                    </div>
                </div>
            </div>
        </div>
    );
};

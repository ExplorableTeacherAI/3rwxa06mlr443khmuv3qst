import { useRef, useState } from "react";
import { Button } from "@/components/atoms";
import { useVar, useSetVar } from "@/stores";

const UNIT = 42;
const GRID_MAX = 8;
const PAD_LEFT = 46;
const PAD_TOP = 26;
const PAD_RIGHT = 32;
const PAD_BOTTOM = 42;
const PLOT = GRID_MAX * UNIT;
const VIEW_WIDTH = PAD_LEFT + PLOT + PAD_RIGHT;
const VIEW_HEIGHT = PAD_TOP + PLOT + PAD_BOTTOM;

const COLOR_A = "#2563eb";
const COLOR_B = "#db2777";
const COLOR_LINE = "#059669";

const toScreenX = (x: number) => PAD_LEFT + x * UNIT;
const toScreenY = (y: number) => PAD_TOP + (GRID_MAX - y) * UNIT;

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
        const rect = svgRef.current.getBoundingClientRect();
        const scale = rect.width / VIEW_WIDTH;
        const gx = Math.round((event.clientX - rect.left - scale * PAD_LEFT) / (scale * UNIT));
        const gy = GRID_MAX - Math.round((event.clientY - rect.top - scale * PAD_TOP) / (scale * UNIT));
        const clampedX = Math.max(0, Math.min(GRID_MAX, gx));
        const clampedY = Math.max(0, Math.min(GRID_MAX, gy));
        if (dragging === "A") {
            setVar("distancePointAx", clampedX);
            setVar("distancePointAy", clampedY);
        } else {
            setVar("distancePointBx", clampedX);
            setVar("distancePointBy", clampedY);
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
        { text: `Square root:  √${sumOfSquares} = ${round2(distance)}`, note: "This is the distance." },
    ];

    const gridLines = Array.from({ length: GRID_MAX + 1 }, (_, index) => index);

    return (
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
            <div className="lg:w-[58%]">
                <svg
                    ref={svgRef}
                    viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
                    style={{ width: "100%", height: "auto", touchAction: "none" }}
                    onPointerMove={moveTo}
                    onPointerUp={() => setDragging(null)}
                    onPointerLeave={() => setDragging(null)}
                >
                    <rect
                        x={PAD_LEFT}
                        y={PAD_TOP}
                        width={PLOT}
                        height={PLOT}
                        fill="#f8fafc"
                        stroke="#cbd5e1"
                    />
                    {gridLines.map((index) => (
                        <g key={`grid-${index}`}>
                            <line
                                x1={toScreenX(index)}
                                y1={PAD_TOP}
                                x2={toScreenX(index)}
                                y2={PAD_TOP + PLOT}
                                stroke="#e2e8f0"
                            />
                            <line
                                x1={PAD_LEFT}
                                y1={toScreenY(index)}
                                x2={PAD_LEFT + PLOT}
                                y2={toScreenY(index)}
                                stroke="#e2e8f0"
                            />
                            <text
                                x={toScreenX(index)}
                                y={PAD_TOP + PLOT + 20}
                                textAnchor="middle"
                                fontSize="12"
                                fill="#64748b"
                            >
                                {index}
                            </text>
                            <text
                                x={PAD_LEFT - 10}
                                y={toScreenY(index) + 4}
                                textAnchor="end"
                                fontSize="12"
                                fill="#64748b"
                            >
                                {index}
                            </text>
                        </g>
                    ))}

                    {/* horizontal and vertical legs */}
                    <line
                        x1={toScreenX(ax)}
                        y1={toScreenY(ay)}
                        x2={toScreenX(bx)}
                        y2={toScreenY(ay)}
                        stroke="#94a3b8"
                        strokeWidth={2}
                        strokeDasharray="6 4"
                    />
                    <line
                        x1={toScreenX(bx)}
                        y1={toScreenY(ay)}
                        x2={toScreenX(bx)}
                        y2={toScreenY(by)}
                        stroke="#94a3b8"
                        strokeWidth={2}
                        strokeDasharray="6 4"
                    />
                    {dx !== 0 && (
                        <text
                            x={toScreenX((ax + bx) / 2)}
                            y={toScreenY(ay) + (by > ay ? 18 : -8)}
                            textAnchor="middle"
                            fontSize="12"
                            fill="#475569"
                        >
                            {Math.abs(dx)} across
                        </text>
                    )}
                    {dy !== 0 && (
                        <text
                            x={toScreenX(bx) + (bx > ax ? 8 : -8)}
                            y={toScreenY((ay + by) / 2)}
                            textAnchor={bx > ax ? "start" : "end"}
                            fontSize="12"
                            fill="#475569"
                        >
                            {Math.abs(dy)} up
                        </text>
                    )}

                    {/* straight-line distance */}
                    <line
                        x1={toScreenX(ax)}
                        y1={toScreenY(ay)}
                        x2={toScreenX(bx)}
                        y2={toScreenY(by)}
                        stroke={COLOR_LINE}
                        strokeWidth={3}
                    />

                    <circle
                        cx={toScreenX(ax)}
                        cy={toScreenY(ay)}
                        r={9}
                        fill={COLOR_A}
                        stroke="#ffffff"
                        strokeWidth={2}
                        style={{ cursor: "grab" }}
                        onPointerDown={() => setDragging("A")}
                    />
                    <circle
                        cx={toScreenX(bx)}
                        cy={toScreenY(by)}
                        r={9}
                        fill={COLOR_B}
                        stroke="#ffffff"
                        strokeWidth={2}
                        style={{ cursor: "grab" }}
                        onPointerDown={() => setDragging("B")}
                    />
                    <text
                        x={toScreenX(ax)}
                        y={toScreenY(ay) - 14}
                        textAnchor="middle"
                        fontSize="12"
                        fontWeight="600"
                        fill={COLOR_A}
                    >
                        A ({ax}, {ay})
                    </text>
                    <text
                        x={toScreenX(bx)}
                        y={toScreenY(by) - 14}
                        textAnchor="middle"
                        fontSize="12"
                        fontWeight="600"
                        fill={COLOR_B}
                    >
                        B ({bx}, {by})
                    </text>
                </svg>
                <div className="mt-1 text-center text-xs text-slate-500">
                    Drag either player to a new square on the map.
                </div>
            </div>

            <div className="lg:w-[42%]">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Working, one line at a time
                    </div>
                    <div className="space-y-2">
                        {workingLines.map((line, index) => (
                            <div
                                key={line.text}
                                className={`rounded-lg px-3 py-2 font-mono text-sm transition-opacity ${
                                    index < step
                                        ? "bg-white text-slate-800 opacity-100"
                                        : "bg-white/40 text-slate-300 opacity-60"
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
                    <div className="mt-4 flex items-center gap-2">
                        <Button
                            onClick={() => setStep((current) => Math.min(current + 1, workingLines.length))}
                            disabled={step >= workingLines.length}
                        >
                            {step === 0 ? "Start working" : "Next step"}
                        </Button>
                        <Button variant="outline" onClick={() => setStep(0)}>
                            Reset
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

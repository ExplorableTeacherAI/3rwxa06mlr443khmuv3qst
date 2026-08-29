import { useState, type ReactNode } from "react";
import { Button, Input } from "@/components/atoms";

export interface CoordinateTrap {
    x: number;
    y: number;
    message: string;
}

export interface CoordinatePracticeQuestionProps {
    prompt: ReactNode;
    answerX: number;
    answerY: number;
    tolerance?: number;
    correctMessage: string;
    hints: string[];
    traps?: CoordinateTrap[];
    label?: string;
}

export const CoordinatePracticeQuestion = ({
    prompt,
    answerX,
    answerY,
    tolerance = 0.05,
    correctMessage,
    hints,
    traps = [],
    label = "Practice",
}: CoordinatePracticeQuestionProps) => {
    const [entryX, setEntryX] = useState("");
    const [entryY, setEntryY] = useState("");
    const [attempts, setAttempts] = useState(0);
    const [feedback, setFeedback] = useState<{ correct: boolean; message: string } | null>(null);

    const check = () => {
        const valueX = Number(entryX.trim());
        const valueY = Number(entryY.trim());
        if (entryX.trim() === "" || entryY.trim() === "" || Number.isNaN(valueX) || Number.isNaN(valueY)) {
            setFeedback({ correct: false, message: "Fill in both boxes with numbers, then press Check." });
            return;
        }
        if (Math.abs(valueX - answerX) <= tolerance && Math.abs(valueY - answerY) <= tolerance) {
            setFeedback({ correct: true, message: correctMessage });
            return;
        }
        const nextAttempt = attempts + 1;
        setAttempts(nextAttempt);
        const trap = traps.find(
            (t) => Math.abs(valueX - t.x) <= tolerance && Math.abs(valueY - t.y) <= tolerance,
        );
        if (trap) {
            setFeedback({ correct: false, message: trap.message });
            return;
        }
        setFeedback({
            correct: false,
            message: hints[Math.min(nextAttempt - 1, hints.length - 1)],
        });
    };

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                {label}
            </div>
            <div className="mb-3 text-[15px] leading-relaxed text-slate-800">{prompt}</div>
            <div className="flex flex-wrap items-center gap-2">
                <span className="text-slate-500">(</span>
                <Input
                    value={entryX}
                    onChange={(e) => setEntryX(e.target.value)}
                    className="w-20"
                    placeholder="x"
                    inputMode="decimal"
                />
                <span className="text-slate-500">,</span>
                <Input
                    value={entryY}
                    onChange={(e) => setEntryY(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") check();
                    }}
                    className="w-20"
                    placeholder="y"
                    inputMode="decimal"
                />
                <span className="text-slate-500">)</span>
                <Button onClick={check}>Check</Button>
                {attempts > 0 && !feedback?.correct && (
                    <span className="text-xs text-slate-400">
                        {attempts} {attempts === 1 ? "try" : "tries"}
                    </span>
                )}
            </div>
            {feedback && (
                <div
                    className={`mt-3 rounded-lg px-3 py-2 text-sm ${
                        feedback.correct
                            ? "bg-emerald-50 text-emerald-800"
                            : "bg-amber-50 text-amber-900"
                    }`}
                >
                    {feedback.message}
                </div>
            )}
        </div>
    );
};

import { useState, type ReactNode } from "react";
import { Button, Input } from "@/components/atoms";

export interface AnswerTrap {
    /** A wrong value that reveals a specific misconception */
    value: number;
    /** Feedback shown when the student lands on this value */
    message: string;
}

export interface NumericPracticeQuestionProps {
    /** The question shown to the student */
    prompt: ReactNode;
    /** The correct numeric answer */
    answer: number;
    /** How close counts as correct */
    tolerance?: number;
    /** Feedback shown when the answer is right */
    correctMessage: string;
    /** Progressive hints: first wrong attempt gets hints[0], second hints[1], and so on */
    hints: string[];
    /** Wrong values that carry their own targeted feedback */
    traps?: AnswerTrap[];
    placeholder?: string;
    label?: string;
}

export const NumericPracticeQuestion = ({
    prompt,
    answer,
    tolerance = 0.05,
    correctMessage,
    hints,
    traps = [],
    placeholder = "Your answer",
    label = "Practice",
}: NumericPracticeQuestionProps) => {
    const [entry, setEntry] = useState("");
    const [attempts, setAttempts] = useState(0);
    const [feedback, setFeedback] = useState<{ correct: boolean; message: string } | null>(null);

    const check = () => {
        const value = Number(entry.trim());
        if (entry.trim() === "" || Number.isNaN(value)) {
            setFeedback({ correct: false, message: "Type a number in the box, then press Check." });
            return;
        }
        if (Math.abs(value - answer) <= tolerance) {
            setFeedback({ correct: true, message: correctMessage });
            return;
        }
        const nextAttempt = attempts + 1;
        setAttempts(nextAttempt);
        const trap = traps.find((t) => Math.abs(value - t.value) <= tolerance);
        if (trap) {
            setFeedback({ correct: false, message: trap.message });
            return;
        }
        const hint = hints[Math.min(nextAttempt - 1, hints.length - 1)];
        setFeedback({ correct: false, message: hint });
    };

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                {label}
            </div>
            <div className="mb-3 text-[15px] leading-relaxed text-slate-800">{prompt}</div>
            <div className="flex flex-wrap items-center gap-2">
                <Input
                    value={entry}
                    onChange={(e) => setEntry(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") check();
                    }}
                    className="w-40"
                    placeholder={placeholder}
                    inputMode="decimal"
                />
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

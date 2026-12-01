"use client";

import { useEffect, useState } from "react";
import { useUpdateStreakGoal } from "@/hooks/useReadingStreak";
import { X } from "lucide-react";


export default function StreakGoalModal({ isOpen, onClose, streak }) {
    const [goalType, setGoalType] = useState("minutes");
    const [dailyGoalValue, setDailyGoalValue] = useState(15);
    const { mutateAsync, isPending, error } = useUpdateStreakGoal();

    useEffect(() => {
        if (streak && isOpen) {
            setGoalType(streak.goal_type || "minutes");
            setDailyGoalValue(streak.daily_goal_value || 15);
        }
    }, [streak, isOpen])

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        const numericValue = Number(dailyGoalValue);

        if (!Number.isFinite(numericValue) || numericValue < 1 || numericValue > 1440) {
            return;
        }

        await mutateAsync({
            goal_type: goalType,
            daily_goal_value: numericValue
        });

        onClose();
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#16161b] p-6 text-zinc-100 shadow-2xl">
                <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-base font-semibold">Щоденна мета читання</h3>

                    <button
                        type="button"
                        onClick={ onClose }
                        className="rounded-lg p-1 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                        aria-label="Закрити"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <form onSubmit={ handleSubmit } className="space-y-4">
                    <div>
                        <label className="mb-1.5 block text-xs text-zinc-400">
                            Одиниця вимірювання
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                type="button"
                                onClick={() => setGoalType("minutes")}
                                className={`rounded-xl border px-3 py-2 text-xs font-medium transition ${ goalType === "minutes"
                                    ? "border-rose-500 bg-rose-500/15 text-rose-200"
                                    : "border-white/10 bg-white/3 text-zinc-300 hover:bg-white/7"
                                 }`}
                            >
                                Хвилини
                            </button>
                            <button
                                type="button"
                                onClick={() => setGoalType("pages")}
                                className={`rounded-xl border px-3 py-2 text-xs font-medium transition ${ goalType === "pages" 
                                    ? "border-rose-500 bg-rose-500/15 text-rose-200"
                                    : "border-white/10 bg-white/3 text-zinc-300 hover:bg-white/7"
                                }`}
                            >
                                Сторінки
                            </button>
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="streak-goal-value"
                            className="mb-1.5 block text-xs text-zinc-400"
                        >
                            Ціль на день ({ goalType === "pages" ? "сторінок" : "хвилин" })
                        </label>
                        <input
                            id="streak-goal-value"
                            type="number"
                            min={ 1 }
                            max={ 1440 }
                            value={ dailyGoalValue }
                            onChange={(e) => setDailyGoalValue(e.target.value)}
                            className="w-full rounded-xl border border-white/10 bg-[#0e0e12] px-3.5 py-2
                            text-sm text-white focus:border-rose-500 focus:outline-none"
                        />
                    </div>

                    { error && (
                        <p className="text-xs text-rose-400">
                            Не вдалось зберегти мету. Спробуйте ще раз.
                        </p>
                    ) }

                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={ onClose }
                            className="rounded-xl border border-white/10 px-4 py-2 text-xs font-medium
                            text-zinc-300 transition hover:bg-white/6"
                        >
                            Скасувати
                        </button>
                        <button
                            type="submit"
                            disabled={ isPending }
                            className="rounded-xl bg-[#e11d48] px-4 py-2 text-xs font-medium text-white 
                            transition hover:bg-[#be123c] disabled:opacity-50"
                        >
                            { isPending ? "Збереження..." : "Зберегти" }
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
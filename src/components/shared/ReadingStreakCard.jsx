"use client"

import { useState } from "react"
import { useAuth } from "@/hooks/useAuth";
import { useCreateFreezeDay, useReadingStreak } from "../../hooks/useReadingStreak";
import { Award, CheckCircle2, Flame, Settings, Snowflake } from "lucide-react";
import StreakGoalModal from "../modals/StreakGoalModals";


function getTodayIsolate() {
    return new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Kyiv" })
}


export const ReadingStreakCard = ({ compact=false }) => {
    const { user } = useAuth();

    const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
    const { data: streak, isLoading, isError } = useReadingStreak(true, user);
    const { mutateAsync: createFreeze, isPending: isFreezing } = useCreateFreezeDay();

    if (isLoading) {
        return (
            <div
                className={`animate-pulse rounded-2xl border border-white/10 bg-[#141418] ${
                compact ? "h-28 p-3.5" : "h-44 p-5"
                }`}
            />
        )
    }

    if (isError || !streak) {
        return (
            <div className="rounded-2xl border border-white/10 bg-[#141418] p-4 text-xs text-zinc-400">
                { console.log(`STREAK: ${streak}`) }
                { console.log(user) }
                Серія читання поки недоступна
            </div>
            );
    }

    const unitLabel = streak.goal_type === "pages" ? "стор." : "хв";
    const currentProgress = streak.today_progress ?? 0;
    const goalValue = Math.max(1, streak.daily_goal_value ?? 1);
    const progressPercent = Math.min(100, Math.round((currentProgress / goalValue) * 100))

    const unlockedMilestones = Array.isArray(streak.milestones) ? streak.milestones : [];

    const handleFreezeToday = async () => {
        if (!streak.freezes_available || streak.freezes_available <= 0) return;

        await createFreeze({ 
            frozenDate: getTodayIsolate(),
            source: "manual"
        })
    }

    if (compact) {
        return (
            <>
                <div className="rounded-xl border border-white/10 bg-[#16161b] p-3.5 text-zinc-100">
                    <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
                                <Flame className="w-5 h-5" />
                            </div>
                            <div>
                                <div className="flex items-baseline gap-1.5">
                                    <span className="text-lg font-bold leading-none">
                                        { streak.current_streak }
                                    </span>
                                    <span className="text-xs text-zinc-600">дн. серія</span>
                                </div>
                                <p className="mt-1 text-[11px] text-zinc-400">
                                    Сьогодні: { currentProgress }/{ goalValue } { unitLabel }
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => setIsGoalModalOpen(true)}
                            className="rounded-lg border border-white/10 bg-white/4 p-1.5 text-zinc-400 transition
                            hover:bg-white/8 hover:text-zinc-100"
                            title="Налаштувати щоденну мету"
                        >
                            <Settings className="h-4 w-4" />
                        </button>
                    </div>

                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                            className="h-full rounded-full bg-linear-to-r from-amber-500 to-rose-500 transition-all duration-300"
                            style={{ width: `${progressPercent}%` }}
                        />
                    </div>

                    <div className="mt-2 flex items-center justify-between text-[11px] text-zinc-400">
                        <span className="inline-flex items-center gap-1 text-sky-300">
                            <Snowflake className="h-3.5 w-3.5" />
                            { streak.freezes_available }/{ streak.max_freezes }
                        </span>
                        <span>Рекорд: { streak.best_streak } дн.</span>
                    </div>
                </div>

                <StreakGoalModal 
                    isOpen={ isGoalModalOpen }
                    onClose={() => setIsGoalModalOpen(false)}
                    streak={ streak }
                />
            </>
        )
    }
    
    return (
        <>
            <section className="rounded-2xl border border-white/10 bg-[#141418] p-5 text-zinc-100">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                            <Flame className="h-6 w-6" />
                        </div>

                        <div>
                            <div className="flex flex-wrap items-center gap-2.5">
                                <span className="text-2xl font-bold tracking-tight">
                                    { streak.current_streak }
                                </span>
                                <span className="text-sm text-zinc-400">днів поспіль</span>

                                { streak.is_goal_completed_today && (
                                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5
                                    py-0.5 text-xs font-medium text-emerald-300">
                                        <CheckCircle2 className="h-3.5 w-3.5" />
                                        Мета виконана
                                    </span>
                                ) }
                            </div>

                            <p className="mt-1 text-xs text-zinc-400">
                                Найкраща серія:{" "}
                                <strong className="font-semibold text-zinc-200">
                                    { streak.best_streak }
                                </strong>{" "}
                                дн.
                                { streak.last_active_date ? ` · Остання активність: ${ streak.last_active_date }` : "" }
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsGoalModalOpen(true)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/4
                        px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-white/8"
                    >
                        <Settings className="h-3.5 w-3.5" />
                        Змінити мету
                    </button>
                </div>

                <div className="mt-4">
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                        <span className="text-zinc-300">
                            Прогрес сьогодні:{" "}
                            <strong className="font-semibold text-white">
                                { currentProgress }
                            </strong>{" "}
                            / <strong className="font-semibold text-white">{ goalValue }</strong>{" "}
                            { unitLabel }
                        </span>
                        <span className="font-medium text-zinc-400">
                            { progressPercent }%
                        </span>
                    </div>

                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                        <div className="h-full rounded-full bg-linear-to-r from-amber-500 to-rose-500 transition-all duration-300" 
                            style={{ width: `${ progressPercent }%` }}
                        />
                    </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs">
                    <div className="flex flex-wrap items-center gap-2 text-sky-300">
                        <Snowflake className="h-4 w-4" />
                        <span>
                            Заморозки:{" "}
                            <strong className="font-semibold text-white">
                                { streak.freezes_available }
                            </strong>{""}
                            / { streak.max_freezes }
                        </span>

                        { !streak.is_goal_completed_today && streak.freezes_available > 0 && (
                            <button
                                type="button"
                                disabled={ isFreezing }
                                onClick={ handleFreezeToday }
                                className="ml-1 rounded-lg border border-sky-400/30 bg-sky-500/15 px-2.5
                                py-1 text-xs font-medium text-sky-200 transition hover:bg-sky-500/25 disabled:opacity-50"
                            >
                                { isFreezing ? "Застосування..." : "Заморозити сьогодні" }
                            </button>
                        ) }
                    </div>

                    <div className="flex items-center gap-1.5 text-zinc-300">
                        <Award className="h-4 w-4 text-amber-400" />
                        <span>
                            Віх відкрито:{" "}
                            <strong className="font-semibold text-white">
                                { unlockedMilestones.length }
                            </strong>
                        </span>
                    </div>
                </div>
            </section>

            <StreakGoalModal
                isOpen={ isGoalModalOpen }
                onClose={() => setIsGoalModalOpen(false) }
                streak={ streak }
            />
        </>
    )
}

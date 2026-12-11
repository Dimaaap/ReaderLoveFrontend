"use client"

import { useState } from "react"
import { useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useCreateFreezeDay, useReadingStreak } from "../../hooks/useReadingStreak";
import { CheckCircle2, Flame, Settings, Snowflake, Trophy } from "lucide-react";
import StreakGoalModal from "../modals/StreakGoalModals";
import { AllLinks } from "@/utils";
import { STREAK_QUERY_KEY } from "@/hooks/useReadingSession";


function getTodayIsolate() {
    return new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Kyiv" })
}


export const ReadingStreakCard = ({ compact=false }) => {
    const { user } = useAuth();
    const queryClient = useQueryClient();

    const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
    const [isRecovering, setIsRecovering] = useState(false);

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
        return null;
    }

    const unitLabel = streak.goal_type === "pages" ? "стор." : "хв";
    const currentProgress = streak.today_progress ?? 0;
    const goalValue = Math.max(1, streak.daily_goal_value ?? 1);
    const progressPercent = Math.min(100, Math.round((currentProgress / goalValue) * 100))
    const freezesCount = streak.freezes_available ?? 0;

    const missedDays = Math.max(0, streak.missed_days ?? 0);
    const canFreezeMissed = Boolean(streak.can_freeze_missed) && missedDays > 0;

    const today = getTodayIsolate();

    const isTodayFrozen = (streak?.freezes || []).some((freeze) => {
        return freeze.frozen_date?.slice(0, 10) === today;
    })

    const handleFreezeToday = async () => {
        if (freezesCount <= 0 || isFreezing || isTodayFrozen || streak.is_goal_completed_today) return;

        try {
            await createFreeze({ 
                frozenDate: today,
                source: "manual"
            })    
        } catch (err) {
            console.error("Не вдалось заморозити день: ", error)
        }
        
    }

    const handleRecoverMissedDays = async () => {
        if (!canFreezeMissed || isRecovering) return;

        setIsRecovering(true);
        try {
            const response = await fetch(AllLinks.readingStreaks.RECOVER_READING_STREAKS, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                }
            })

            if (response.ok) {
                await queryClient.invalidateQueries({ queryKey: ["reading-streak"] })
            }
        } finally {
            setIsRecovering(false)
        }
    }

    const handleResetStreak = async () => {
        if (isRecovering) return;

        setIsRecovering(true);
        try {
            const response = await fetch(AllLinks.readingStreaks.RESET_STREAK, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                }
            })

            if (response.ok) {
                await queryClient.invalidateQueries({ queryKey: STREAK_QUERY_KEY })
            }
        } finally {
            setIsRecovering(false)
        }
    }

    if (compact) {
        return (
            <>
                <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-800/80 bg-[#141113]
                px-3 py-2 text-xs text-zinc-200">
                    <div className="flex itmems-center gap-2">
                        <Flame className="h-4 w-4 shrink-0 text-amber-400" />
                        <span className="font-semibold text-white">
                            { streak.current_streak } дн.
                        </span>
                        <span className="text-zinc-500">·</span>
                        <span className="text-zinc-400">
                            { currentProgress }/{ goalValue } { unitLabel }
                        </span>
                    </div>

                    <button 
                        type="button"
                        onClick={() => setIsGoalModalOpen(true)}
                        title="Змінити мету"
                        className="rounded-lg p-1 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
                    >
                        <Settings className="h-3.5 w-3.5" />
                    </button>
                </div>

                { canFreezeMissed && (
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            disabled={ isRecovering }
                            onClick={ handleRecoverMissedDays }
                            className="rounded-lg border border-sky-400/25 bg-sky-500/15 px-2.5 py-1 text-[11px] font-medium
                            text-sky-200 transition hover:bg-sky-500/25 disabled:opacity-50 cursor-pointer"
                        >
                            { isRecovering ? "Заморожуємо..." : `   Заморозити пропущені (${missedDays} дн.)` }
                        </button>

                        <button
                            type="button"
                            disabled={ isRecovering }
                            onClick={ handleResetStreak }
                            className="rounded-lg border border-zinc-700 bg-zinc-900/80 px-2 py-1 text-[11px] font-medium
                            text-zinc-400 transition hover:border-zinc-600 hover:text-white disabled:opacity-50 cursor-pointer"
                        >
                            Скинути
                        </button>    
                    </div>
                    
                ) }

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
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 rounded-xl border border-zinc-800/80
            bg-[#141113] px-4 py-2.5 text-xs text-zinc-200">
                { console.log(streak) }
                <div className="flex items-center gap-2.5">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
                        <Flame className="h-4 w-4" />
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white">
                            { streak.current_streak }
                        </span>
                        <span className="text-zinc-400">
                            { streak.current_streak === 1 
                            ? "день серії" 
                            : streak.current_streak >= 2 && streak.current_streak <= 4
                            ? "дні серії"
                            : "днів серії" }
                        </span>

                        { streak.is_goal_completed_today && (
                            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5
                            text-[11px] font-medium text-emerald-300">
                                <CheckCircle2 className="h-3 w-3" />
                                Виконано
                            </span>
                        ) }
                    </div>
                </div>

                <div className="flex flex-1 max-w-xs min-w-47.5 items-center gap-3">
                    <div className="w-full">
                        <div className="mb-1 flex items-center justify-between text-[11px]">
                            <span className="text-zinc-400">
                                Сьогодні:{" "}
                                <strong className="font-semibold text-zinc-100">
                                    { currentProgress }
                                </strong>{" "}
                                / { goalValue } { unitLabel }
                            </span>
                            <span className="text-zinc-500">{ progressPercent }%</span>
                        </div>
                        <div className="w-full overflow-hidden rounded-full bg-zinc-800 h-1.5">
                            <div 
                                className="h-full rounded-full bg-linear-to-r from-amber-400 to-[#FF4B6B] 
                                transition-all duration-300" 
                                style={{ width: `${ progressPercent }%` }}
                            />
                        </div>
                    </div>
                </div>

                <div className="flex items-center text-zinc-400 gap-3.5 text-[11px]">
                    <span className="inline-flex items-center gap-1 text-sky-300" title="Доступні заморозки">
                        <Snowflake className="h-3.5 w-3.5" />
                        <strong className="font-semibold text-zinc-100">{ freezesCount }</strong>
                    </span>

                    { canFreezeMissed && (
                        <button
                            type="button"
                            disabled={ isRecovering }
                            onClick={ handleRecoverMissedDays }
                            className="rounded-lg border border-sky-400/35 bg-sky-500/15 px-2.5 py-1 text-[11px]
                            font-medium text-sky-200 transition hover:bg-sky-500/25 disabled:opacity-50"
                        >
                            { isRecovering ? "Заморожуємо..." : `Заморозити ${ missedDays } дн.` }
                        </button>
                    ) }

                    { !streak.is_goal_completed_today && freezesCount > 0 && (
                        <button 
                        type="button"
                        disabled={ isFreezing || isTodayFrozen || freezesCount <= 0 }
                        className={`rounded-lg border px-2 py-1 text-[11px] font-medium transition disabled:cursor-not-allowed
                        disabled:opacity-60 ${
                            isTodayFrozen
                                ? "border-sky-400/20 bg-sky-500/15 text-sky-300"
                                : "border-sky-400/25 bg-sky-500/10 text-sky-200 hover:bg-sky-500/20"
                        }`}
                        onClick={ handleFreezeToday }
                        >
                            { isTodayFrozen ? "Вже заморожено" : isFreezing ? "..." : "Заморозити" }
                        </button>
                    ) }

                    <span className="hidden items-center gap-1 sm:inline-flex" title="Найкраща серія">
                        <Trophy className="h-3.5 w-3.5 text-amber-400/80" />
                        <span>Рекорд: { streak.best_streak }</span>
                    </span>

                    <button 
                    type="button"
                    onClick={() => setIsGoalModalOpen(true)}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900/80
                    px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white">
                        <Settings className="h-3.5 w-3.5" />
                        <span>Мета</span>
                    </button>
                </div>
            </div>

            <StreakGoalModal
                isOpen={ isGoalModalOpen }
                onClose={() => setIsGoalModalOpen(false) }
                streak={ streak }
            />
        </>
    )
}

"use client"

import { useReadingStreak } from "@/hooks/useReadingStreak"
import { StreakRecoveryModal } from "./modals/StreakRecoveryModal";


export function ReadingStreakRecovery({ enabled }) {
    const { 
        streak, 
        isLoading, 
        requiresFreezeDecision, 
        freezeMissesDays, 
        declineFreeze, 
        isResolving, 
        resolveError 
    } = useReadingStreak(enabled)

    if (isLoading || !requiresFreezeDecision) {
        return null;
    }

    return (
        <StreakRecoveryModal 
            streak={ streak }
            onFreeze={ freezeMissesDays }
            onDecline={ declineFreeze }
            isLoading={ isResolving }
            error={ resolveError }
        />
    )
}
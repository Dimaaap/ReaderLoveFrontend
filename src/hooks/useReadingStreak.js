"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AllLinks, fetcher } from "@/utils";
import { STREAK_QUERY_KEY } from "./useReadingSession";

export function useReadingStreak(withRelations = true, user=null) {

    const userIdentifier = user?.settings?.user_id || user?.username || "me";

    return useQuery({
        queryKey: [...STREAK_QUERY_KEY, userIdentifier, withRelations],
        enabled: user !== undefined,
        queryFn: () => fetcher(AllLinks.readingStreaks.MY_STREAK(withRelations), {
            credentials: "include"
        }),
        staleTime: 30_000,
    });
}

export function useUpdateStreakGoal() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload) => {
            const response = await fetch(AllLinks.readingStreaks.UPDATE_GOAL, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                throw new Error("Не вдалося оновити мету читання");
            }

            return response.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: STREAK_QUERY_KEY });
        },
    });
}

export function useCreateFreezeDay() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ frozenDate, source = "manual" }) => {
            const response = await fetch(
                AllLinks.readingStreaks.CREATE_FREEZE_DAY(frozenDate, source),
                {
                    method: "POST",
                    credentials: "include",
                }
            );

            if (!response.ok) {
                throw new Error("Не вдалося застосувати заморозку");
            }

            return response.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: STREAK_QUERY_KEY });
        },
    });
}
"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AllLinks, fetcher } from "@/utils";
import { STREAK_QUERY_KEY } from "./useReadingSession";

export const READING_STREAK_QUERY_KEY = ["reading-streak"]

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

export function useResolveMissedDays(user=null) {
    const queryClient = useQueryClient();

    const userIdentifier = user?.settings?.user_id || user?.username || "me";

    return useMutation({
        mutationFn: async (action) => {
            const response = await fetch(AllLinks.readingStreaks.RESOLVE_MISSED, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({ action })
            });
            
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || "Не вдалось обробити пропущені дні")
            }

            return data;
        },

        onSuccess: (data) => {
            queryClient.setQueryData(
                [...STREAK_QUERY_KEY, userIdentifier, true],
                data
            );

            queryClient.invalidateQueries({
                queryKey: STREAK_QUERY_KEY
            })
        }
    })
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
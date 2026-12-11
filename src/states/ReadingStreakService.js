import { AllLinks } from "../utils/endpoints"


export async function getReadingStreak() {
    const response = await fetch(AllLinks.readingStreaks.MY_STREAK, {
        method: "GET",
        credentials: "include"
    });

    if (!response.ok) {
        throw new Error("Не вдалось отримати streak")
    }

    return response.json();
}


export async function resolveMissedDays(action) {
    const response = await fetch(AllLinks.readingStreaks.RESOLVE_MISSED, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ action })
    })

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || "Не вдалось обробити пропущені дні")
    }

    return data;
}
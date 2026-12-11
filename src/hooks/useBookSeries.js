import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AllLinks } from "../utils/endpoints";

const PAGE_SIZE = 7;

async function fetchJson(url, options = {}) {
    const response = await fetch(url, {
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {}),
        },
        ...options,
    });

    if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new Error(errorBody.detail || `Request failed (${response.status})`);
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}

export function useInfiniteUserSeriesShelves(username, { onlyStarted = true, search = "" } = {}) {
    const normalizedSearch = search.trim();

    return useInfiniteQuery({
        queryKey: [
            "book-series",
            "shelves",
            "infinite",
            username,
            { onlyStarted, search: normalizedSearch },
        ],
        initialPageParam: 0,
        queryFn: ({ pageParam = 0 }) => {
            const limit = PAGE_SIZE;
            const offset = pageParam;

            return fetchJson(
                AllLinks.bookSeries.GET_USER_SERIES_SHELVES(
                    encodeURIComponent(username),
                    onlyStarted,
                    normalizedSearch,
                    limit,
                    offset
                )
            );
        },
        getNextPageParam: (lastPage, allPages) => {
            if (!Array.isArray(lastPage) || lastPage.length < PAGE_SIZE) {
                return undefined;
            }

            return allPages.length * PAGE_SIZE;
        },
        enabled: Boolean(username),
    });
}

export function useSeriesShelf(seriesId, username = null) {
    return useQuery({
        queryKey: ["book-series", seriesId, "shelf", username || "anon"],
        queryFn: () => {
            const query = username ? `?username=${encodeURIComponent(username)}` : "";
            return fetchJson(AllLinks.bookSeries.GET_SERIES_SHELF(seriesId, query));
        },
        enabled: Boolean(seriesId),
    });
}

export function useAllBookSeries(search = "") {
    return useQuery({
        queryKey: ["book-series", "all", search],
        queryFn: () => {
            const query = search.trim() ? `?search=${encodeURIComponent(search.trim())}` : "";
            return fetchJson(AllLinks.bookSeries.GET_ALL_SERIES(query));
        },
    });
}

export function useCreateBookSeries() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload) =>
            fetchJson(AllLinks.bookSeries.CREATE_BOOK_SERIA, {
                method: "POST",
                body: JSON.stringify(payload),
            }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["book-series"] });
        },
    });
}
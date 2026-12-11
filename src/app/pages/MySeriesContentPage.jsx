"use client";

import { useAuth } from "@/hooks/useAuth";
import { useEffect, useRef, useState } from "react";
import { useInfiniteUserSeriesShelves } from "../../hooks/useBookSeries"
import { BookSeriesShelf, Sidebar } from "@/components";
import { Layers, Search } from "lucide-react";
import { withAuth } from "@/components/WithAuth";

function MySeriesContent () {
    const { user } = useAuth();
    
    const [onlyStarted, setOnlyStarted] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");

    const loadMoreRef = useRef(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchQuery)
        }, 300);
        return () => clearTimeout(timer);
    }, [searchQuery])

    const username = user?.username;
    
    const { 
        data, 
        isLoading, isError, 
        fetchNextPage, 
        hasNextPage, 
        isFetchingNextPage 
    } = useInfiniteUserSeriesShelves(username, { 
        onlyStarted,
        search: debouncedSearch
    })

    const shelves = data?.pages?.flat() ?? [];
    
    useEffect(() => {
        const target = loadMoreRef.current;

        if(!target || !hasNextPage) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];
                if (entry?.isIntersecting && hasNextPage && !isFetchingNextPage) {
                    fetchNextPage();
                }
            },
            {
                root: null,
                rootMargin: "120px",
                threshold: 0.1
            }
        )

        observer.observe(target);
        return () => observer.disconnect();
    }, [hasNextPage, isFetchingNextPage, fetchNextPage, shelves.length])

    return (
        <div className="flex items-start gap-0 w-full bg-[#0D0B0C] min-h-[calc(100dvh-73px)] overflow-y-auto 
        text-white overflow-hidden">
            <Sidebar username={ username } />

            <main className="flex-1 p-8 text-white flex flex-col gap-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-[#141113]
                        text-[#FF4B6B]">
                            <Layers className="h-5 w-5" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-white">Книжкові серії</h1>
                            <p className="text-xs text-zinc-400">
                                Прогрес по томах та полички користувача { username ? `@${ username }` : "" }
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <div className="relative">
                            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-600" />

                            <input 
                                type="text"
                                value={ searchQuery }
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Пошук серії..."
                                className="h-9 rounded-xl border border-zinc-800 bg-[#141113] pr-3 pl-8 text-xs text-zinc-100
                                placeholder:text-zinc-500 focus:border-zinc-700 focus:outline-none"
                            />
                        </div>

                        <div className="flex rounded-xl border border-zinc-800 bg-[#141113] p-1 text-xs">
                            <button
                                type="button"
                                onClick={() => setOnlyStarted(true)}
                                className={`rounded-lg px-3 py-1 font-medium transition cursor-pointer ${
                                    onlyStarted
                                    ? "bg-[#FF4B6B] text-white"
                                    : "text-zinc-400 hover:text-white"
                                }`}
                            >
                                Мої серії
                            </button>

                            <button
                                type="button"
                                onClick={() => setOnlyStarted(false)}
                                className={`rounded-lg px-3 py-1 font-medium transition cursor-pointer ${
                                    !onlyStarted 
                                    ? "bg-[#FF4B6B] text-white"
                                    : "text-zinc-400 hover:text-white"
                                }`}
                            >
                                Усі серії
                            </button>
                        </div>
                    </div>
                </div>

                { isError && (
                    <div className="rounded-2xl border border-red-500/30 bg-[#141113] p-6 text-sm text-red-400">
                        Помилка завантаження серій...
                    </div>
                ) }

                { isLoading && (
                    <div className="flex flex-col gap-6">
                        <div className="h-64 animate-pulse rounded-2xl border-border-zinc-900 bg-[#141113]" />
                        <div className="h-64 animate-pulse rounded-2xl border-border-zinc-900 bg-[#141113]" />
                    </div>
                ) }

                { !isLoading && !isError && shelves.length === 0 && (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed 
                    border-zinc-800 py-14 px-6 text-center bg-[#141113]/60">
                        <p className="text-sm font-medium text-zinc-300">
                            { onlyStarted
                            ? "У вас ще немає книг у серіях із статусом читання або прочитаного."
                            : "Серій за вашим запитом не знайдено"
                            }
                        </p>
                        { onlyStarted && (
                            <button
                                type="button"
                                onClick={() => setOnlyStarted(false)}
                                className="ml-3 rounded-xl border border-zinc-800 bg-[#0D0B0C] px-4 py-2 text-xs
                                font-medium text-zinc-200 transition hover:border-zinc-700 hover:text-white cursor-pointer"
                            >
                                Показати всі серії
                            </button>
                        ) }
                    </div>
                ) }

                { !isLoading && !isError && shelves.length > 0 && (
                    <div className="flex flex-col gap-6">
                        { shelves.map((shelf) => (
                            <BookSeriesShelf key={ shelf.id } shelf={ shelf } />
                        )) }

                        <div ref={ loadMoreRef } className="h-4 w-full" />

                        { isFetchingNextPage && (
                            <div className="h-44 animate-pulse rounded-2xl border border-zinc-900 bg-[#141113]" />
                        ) }
                    </div>
                ) }
            </main>
        </div>
    )
}

const ProtectedSeriesPage = withAuth(MySeriesContent);

export default function MySeriesContentPage() {
    return <ProtectedSeriesPage />
}
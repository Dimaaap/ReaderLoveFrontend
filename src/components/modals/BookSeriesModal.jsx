"use client";

import { X } from "lucide-react";
import { BookSeriesShelf } from "../shared";
import { useSeriesShelf } from "@/hooks/useBookSeries";


export function BookSeriesModal({ isOpen, onClose, seriesId, username }) {
    const { data: shelf, isLoading, isError } = useSeriesShelf(
        isOpen ? seriesId : null,
        username
    )

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        onClick={ onClose }>
            <div className="w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-2xl border border-zinc-800 bg-[#0D0B0C]
            p-5 text-zinc-100 shadow-2xl"
            onClick={(e) => e.stopPropagation()}>
                <div className="mb-4 flex items-center jsutify-between">
                    <h3 className="text-base font-bold text-white">
                        Книги серії
                    </h3>
                    <button
                        type="button"
                        onClick={ onClose }
                        className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white cursor-pointer
                        transition"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                { isLoading && (
                    <div className="h-56 animate-pulse rounded-2xl border border-zinc-900 bg-[#141113]" />
                ) }

                { isError && (
                    <div className="rounded-xl border border-red-500/30 bg-[#141113] p-4 text-xs text-red-400">
                        Не вдалось завантажити серію
                    </div>
                ) }

                { !isLoading && !isError && shelf && <BookSeriesShelf shelf={ shelf } /> }
            </div>
        </div>
    )
}
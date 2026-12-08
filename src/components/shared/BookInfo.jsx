"use client";

import { ChevronDown, ShoppingCart, Star } from "lucide-react";
import { BOOK_STATUSES, BookSelectPopup } from "../modals/BookSelectPopup";
import { getDeclension } from "@/utils/declension";
import { ActiveSessionTimer } from "./ActiveSessionTimer";
import { FlippingBookCover } from "./FlippingBookCover";
import Link from "next/link";

export default function BookInfo({
    book,
    authorNames,
    bookStatus,
    setBookStatus,
    deleteBookStatus,
    isStatusLoading,
    statusMenuOpen,
    setStatusMenuOpen,
    activeSession,
    isStartingSession,
    onOpenStartModal,
    onOpenFinishModal,
    onPause,
    onResume,
    activeSessionId,
    onOpenCyclesModal,
    onOpenRating,
    onOpenSeriesShelf
}) {

    const getImageLink = (link) => {
        if(link && link.startsWith("/media/")){
            link = `http://localhost:8030${link}`;
        } 
        return link;
    }

    const currentStatusObj = BOOK_STATUSES.find((s) => s.key === bookStatus)
    const label = currentStatusObj?.label || "Додати в бібілотеку"

    const handleSaveStatus = async (newStatus) => {
        try {
            if (newStatus === null){
                await deleteBookStatus()
            } else {
                await setBookStatus(newStatus);
            }

            setStatusMenuOpen(false);
        } catch (err) {
            console.error(err)
        }
    }

    const totalPages = book?.pages_count ?? 0;
    const readPages = book?.last_read_page ?? 0;
    const pagesLeft = Math.max(0, totalPages - readPages)

    const isInLibrary = bookStatus !== null && bookStatus !== undefined;
    const isStarted = (book?.last_read_page || 0) > 0;
    const showRatingUnderCover = !activeSession && isInLibrary && bookStatus === "finished";
    const hasUserRating = typeof book?.user_rating === "number" && book.user_rating > 0;

    const cycleHistory = book?.reading_cycle_history;
    const totalCycles = cycleHistory?.total_reads ?? 1;
    const activeCycle = cycleHistory?.cycles?.find(c => c.status === "in_progress") || cycleHistory?.cycles?.[0];
    const currentReadNumber = activeCycle?.read_number ?? 1;

    const seriesInfo = book?.series;
    const rawOrder = book?.series_order;
    const formattedOrder = rawOrder !== null && rawOrder !== undefined 
    ? Number.isInteger(Number(rawOrder))
        ? String(Number(rawOrder))
        : String(rawOrder)
    : null;

    const showFinishedBadge = bookStatus === "finished";
    const finishedCount = Math.max(1, Number(totalCycles) || 1);
    const readWord = getDeclension(finishedCount, ["разів", "рази", "раз"])

    return (
        <div className="flex flex-col gap-6 p-6">
            { console.log(book) }
            { totalCycles > 1 && (
                <div className="flex justify-center -mb-2">
                    <button
                        onClick={ onOpenCyclesModal }
                        className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-800/80 hover:bg-zinc-800 border
                        border-zinc-700/60 text-xs font-medium text-zinc-300 transition-all cursor-pointer shadow-sm"
                    >
                        <span>Читання { currentReadNumber } з { totalCycles }</span>
                        <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
                    </button>
                </div>
            ) }

            <div className="flex gap-5 items-start">
                <div className="shrink-0 flex flex-col items-center gap-3">
                    <div className="relative">
                        <FlippingBookCover
                            imageSrc={ getImageLink(book?.image_link) }
                            title={ book?.title }
                            isOpen={ Boolean(activeSession) }
                        />    

                        { showFinishedBadge && (
                            <div
                                className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 z-10
                                px-2.5 rounded-full bg-zinc-950/85 backdrop-blur-sm border border-white/15
                                text-[11px] font-semibold text-white whitespace-nowrap shadow-md"
                            >
                                прочитано: { finishedCount } { readWord }
                            </div>
                        ) }
                    </div>
                    

                    { showRatingUnderCover && (
                        <button
                            type="button"
                            onClick={ onOpenRating }
                            className="flex items-center justify-center gap-1.5 w-full rounded-xl bg-white py-2.5 px-3
                            text-sm font-semibold text-zinc-950 shadow-sm transition-all hover:bg-zinc-200 
                            active:scale-[0.98] cursor-pointer"
                        >
                            <Star size={ 16 } className="fill-zinc-950 text-zinc-950" />
                            <span>
                                { hasUserRating ? `${ book.user_rating }/5` : "Оцінити" }
                            </span>
                        </button>
                    ) }
                </div>

                <div className="flex flex-col flex-1 gap-4">
                    <div className="grid grid-cols-3 text-center border-b border-zinc-800/80 pb-3 gap-2">
                        <div className="flex flex-col items-center">
                            <span className="text-[12px] font-bold tracking-wider text-zinc-500 uppercase">
                                Оцінка
                            </span>
                            <div className="flex items-center gap-1 mt-0.5">
                                <span className="text-yellow-400 text-sm">☆</span>
                                <span className="text-md font-bold text-white">
                                    { book?.rating?.toFixed(1) ?? "0.0" }
                                </span>
                            </div>
                            <span className="text-[12px] text-zinc-500 mt-0.5">
                                { book?.reviews_count ?? 0 } { getDeclension(book?.reviews_count ?? 0, ["відгуків", "відгуки", "відгук"]) }
                            </span>
                        </div>

                        <div className="flex flex-col items-center border-x border-zinc-800/80 px-2">
                            <span className="text-[12px] font-bold tracking-wider text-zinc-500 uppercase">
                                Обсяг
                            </span>
                            <div className="text-md font-bold text-white mt-0.5">
                                { totalPages }
                            </div>
                            <span className="text-[12px] text-zinc-500 mt-0.5">
                                { getDeclension(totalPages, ["сторінок", "сторінки", "сторінка"]) }
                            </span>
                        </div>   

                        <div className="flex flex-col items-center">
                            <span className="text-[12px] font-bold tracking-wider text-zinc-500 uppercase">
                                Залишилось
                            </span>
                            <span className="text-md font-bold text-white mt-0.5">
                                { pagesLeft }
                            </span>
                            <span className="text-[12px] text-zinc-500 mt-0.5">
                                { getDeclension(pagesLeft, ["сторінок", "сторінки", "сторінка"]) }
                            </span>
                        </div>
                    </div>

                    { activeSession ? (
                         <ActiveSessionTimer
                            sessionId={activeSession.id}
                            startedAt={activeSession.started_at}
                            initialNetDuration={activeSession.net_duration_seconds || 0}
                            isPausedInitial={
                                activeSession.is_paused ?? Boolean(activeSession.paused_at)
                            }
                            onPause={() => onPause(activeSessionId)}
                            onResume={() => onResume(activeSessionId)}
                            onStop={onOpenFinishModal}
                        />
                    ) : (
                        <div className="flex flex-col gap-2">
                            { isInLibrary ? (
                                bookStatus === "finished" ? (
                                    <div className="flex flex-col gap-3 my-2">
                                        <button
                                            type="button"
                                            onClick={ onOpenStartModal }
                                            disabled={ isStartingSession }
                                            className="w-full rounded-xl border border-zinc-700
                                            bg-zinc-800/60 py-2.5 text-sm font-medium
                                            text-zinc-300 transition hover:bg-zinc-800
                                            disabled:opacity-50"
                                        >
                                            Перечитати
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex justify-center my-2">
                                        <div className="flex items-center justify-center p-1.5 rounded-full border-2 border-white/80 
                                        shadow-lg cursor-pointer">
                                            <button
                                                onClick={ onOpenStartModal }
                                                disabled={ isStartingSession }
                                                title={ isStarted ? "Продовжити читати" : "Почати читати" }
                                                className="w-12 h-12 rounded-full bg-[#FF0000] hover:bg-[#e00000] flex items-center 
                                                justify-center transition-all cursor-pointer disabled:opacity-50 active:scale-95 shadow-inner"
                                            >
                                            </button>
                                        </div>
                                    </div>    
                                )
                                
                            ) : (
                                <div className="inline-flex w-[50%] rounded-xl bg-zinc-100 text-zinc-900 font-medium 
                                shadow-md transition-all hover:bg-zinc-200">
                                    <button
                                        onClick={() => setStatusMenuOpen(true)}
                                        disabled={isStatusLoading}
                                        type="button"
                                        className="flex-1 px-4 py-2.5 text-sm font-semibold flex items-center justify-center gap-2 
                                        cursor-pointer disabled:opacity-60"
                                    >
                                        {isStatusLoading ? "Завантаження..." : label}
                                    </button>

                                    <div className="w-px bg-zinc-300 my-2" />

                                    <button
                                        onClick={() => setStatusMenuOpen(true)}
                                        disabled={isStatusLoading}
                                        type="button"
                                        className="px-3 flex items-center justify-center cursor-pointer disabled:opacity-60"
                                    >
                                        <ChevronDown className="w-4 h-4 text-zinc-800" />
                                    </button>
                                </div>
                            ) }

                            {book?.min_price && (
                                <a
                                    href={book?.megogo_book_link || "#"}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-[50%] py-2.5 px-4 rounded-xl border border-amber-500/60 bg-amber-500/10 
                                    hover:bg-amber-500/20 text-white font-semibold text-sm flex items-center justify-center 
                                    gap-2.5 transition-all"
                                >
                                    <ShoppingCart className="w-4 h-4 text-amber-400" />
                                    <span>Купити від {book.min_price} грн</span>
                                </a>
                            )}
                        </div>
                    ) }
                </div>
            </div>

            { seriesInfo && (
                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/25
                        bg-amber-500/5 px-4 py-2.5 text-xs">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="text-zinc-400">Серія:</span>
                                <Link
                                    href={`/series/${seriesInfo.slug || seriesInfo.id}`}
                                    className="font-semibold text-amber-300 hover:text-amber-200 transition-colors"
                                >
                                    { seriesInfo.title }
                                </Link>

                                { formattedOrder && (
                                    <span className="rounded-md border border-amber-400/25 bg-amber-500/15 px-2
                                    py-0.5 text-[11px] font-semibold text-amber-200">
                                        Книга #{ formattedOrder }
                                    </span>
                                ) }
                            </div>

                            { onOpenSeriesShelf && (
                                <button
                                    type="button"
                                    onClick={ onOpenSeriesShelf }
                                    className="text-[11px] font-medium text-zinc-300 hover:text-white underline underline-offset-4
                                    cursor-pointer transition-colors"
                                >
                                    Усі книги в серії
                                </button>
                            ) }
                        </div>
                    ) }

            {book?.description && (
                <p className="text-sm font-normal leading-relaxed text-zinc-300">
                    {book.description}
                </p>
            )}

            <BookSelectPopup
                isOpen={statusMenuOpen}
                onClose={() => setStatusMenuOpen(false)}
                currentStatus={bookStatus}
                onSave={handleSaveStatus}
                isPending={isStatusLoading}
            />
        </div>
    )
}
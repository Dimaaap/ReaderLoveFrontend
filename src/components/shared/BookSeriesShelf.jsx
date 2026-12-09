"use client"

import { BookOpen, CheckCircle2, Layers } from "lucide-react";
import Link from "next/link";

const MEDIA_BASE = "http://localhost:8030/media/books";

function resolveCoverUrl(imageLink) {
    if (!imageLink) return null;
    if (imageLink.startsWith("http://") || imageLink.startsWith("https://")) {
        return imageLink;
    }

    const cleaned = imageLink.replace(/^\/?(media\/books\/)?/, "");
    return `${MEDIA_BASE}/${cleaned}`;
}

export const BookSeriesShelf = ({ shelf }) => {
    const books = [...(shelf.books || [])].sort(
        (a, b) =>
            (a.series_order ?? Number.MAX_SAFE_INTEGER) -
            (b.series_order ?? Number.MAX_SAFE_INTEGER)
    );

    const targetSlotsCount = Math.max(
        books.length,
        shelf.total_series_books_count ?? books.length
    );

    const extraEmptySlots = Math.max(0, targetSlotsCount - books.length);

    return (
        <section className="rounded-2xl border border-zinc-800/80 bg-[#141113] p-4 text-zinc-100">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <Layers className="h-4 w-4 text-amber-400" />
                    <h3 className="text-sm font-semibold text-white">{shelf.title}</h3>
                </div>

                <div className="flex items-center gap-3 text-xs text-zinc-400">
                    <span>
                        Прочитано:{" "}
                        <strong className="font-semibold text-zinc-100">
                            {shelf.read_books_count ?? 0}
                        </strong>{" "}
                        / {targetSlotsCount}
                    </span>
                    <span className="rounded-md bg-zinc-800/90 px-2 py-0.5 text-[11px] font-medium text-zinc-200">
                        {shelf.completion_percent ?? 0}%
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {books.map((book, index) => {
                    const statusValue = book.status ?? book.reading_status ?? book.user_status;
                    const isRead =
                        Boolean(book.is_read) ||
                        statusValue === "finished" ||
                        statusValue === "completed" ||
                        statusValue === "read";

                    const isReading =
                        !isRead &&
                        (Boolean(book.is_reading) ||
                            statusValue === "reading" ||
                            statusValue === "in_progress");

                    const isUnreadSlot = !isRead && !isReading;
                    const coverUrl = resolveCoverUrl(book.custom_image_link || book.image_link);
                    const orderLabel = book.series_order ?? index + 1;

                    const progressValue =
                        typeof book.progress_percent === "number" && book.progress_percent > 0
                            ? book.progress_percent
                            : book.pages_count > 0 && book.last_read_page > 0
                            ? (book.last_read_page / book.pages_count) * 100
                            : 0;

                    if (isUnreadSlot) {
                        return (
                            <Link
                                key={book.id}
                                href={`/books/${book.slug}`}
                                className="group relative flex aspect-2/3 flex-col justify-between overflow-hidden rounded-xl border
                                border-dashed border-zinc-700/80 bg-zinc-900/50 p-2.5 transition
                                hover:border-zinc-500"
                            >
                                {coverUrl && (
                                    <img
                                        src={coverUrl}
                                        alt={book.title}
                                        className="absolute inset-0 h-full w-full object-cover opacity-65 transition
                                        duration-300 group-hover:opacity-95 group-hover:scale-105"
                                    />
                                )}

                                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-black/30" />

                                <div className="relative z-10 flex items-center justify-between gap-1">
                                    <span className="rounded-full border border-dashed border-zinc-500/80 bg-black/70 px-2 py-0.5 text-[10px] font-medium text-zinc-200">
                                        #{orderLabel}
                                    </span>
                                    <span className="rounded bg-black/70 px-1.5 py-0.5 text-[10px] text-zinc-300">
                                        Не прочитано
                                    </span>
                                </div>

                                <div className="relative z-10 mt-auto">
                                    <p className="line-clamp-2 text-xs font-medium text-white">
                                        {book.title}
                                    </p>
                                </div>
                            </Link>
                        );
                    }

                    return (
                        <Link
                            key={book.id}
                            href={`/books/${book.slug}`}
                            className={`group relative flex aspect-2/3 flex-col justify-end overflow-hidden rounded-xl border transition ${
                                isRead
                                    ? "border-emerald-500/40 bg-zinc-900"
                                    : "border-amber-400/50 bg-zinc-900"
                            }`}
                        >
                            {coverUrl ? (
                                <img
                                    src={coverUrl}
                                    alt={book.title}
                                    className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center bg-zinc-800/70 p-2 text-center
                                text-xs text-zinc-400">
                                    {book.title}
                                </div>
                            )}

                            <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/30 to-transparent" />

                            <div className="relative z-10 flex items-center justify-between gap-1 px-2 pt-2">
                                <span className="rounded bg-black/65 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-200">
                                    #{orderLabel}
                                </span>

                                {isRead ? (
                                    <span className="inline-flex items-center gap-0.5 rounded bg-emerald-500/25 px-1.5 py-0.5
                                    text-[10px] font-medium text-emerald-200">
                                        <CheckCircle2 className="h-3 w-3" />
                                        Прочитано
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center gap-0.5 rounded bg-amber-500/25 px-1.5 py-0.5
                                    text-[10px] font-medium text-amber-200">
                                        <BookOpen className="h-3 w-3" />
                                        {Math.round(progressValue)}%
                                    </span>
                                )}
                            </div>
                            

                            <div className="relative z-10 p-2">
                                <p className="line-clamp-2 text-xs font-medium text-white">
                                    {book.title}
                                </p>
                            </div>
                        </Link>
                    );
                })}

                {Array.from({ length: extraEmptySlots }).map((_, idx) => (
                    <div
                        key={`empty-slot-${idx}`}
                        className="flex aspect-2/3 flex-col items-center justify-center rounded-xl border border-dashed
                        border-zinc-800 bg-zinc-950/40 p-2 text-center text-[11px] text-zinc-500"
                    >
                        <span>#{books.length + idx + 1}</span>
                        <span className="mt-0.5 text-[10px]">Слот серії</span>
                    </div>
                ))}
            </div>
        </section>
    );
};
"use client";

import { ReadingBooksInMonth, ReadingYearHeatmap, Sidebar } from "@/components";
import { ReadingCalendar } from "@/components/shared/ReadingCalendar";
import { ReadingStreakCard } from "@/components/shared/ReadingStreakCard";
import { withAuth } from "@/components/WithAuth";
import { useAuth } from "@/hooks/useAuth";
import { useMonthlySessions } from "@/hooks/useMonthlySessions";
import { useReadingStreak } from "@/hooks/useReadingStreak";
import { CalendarDays, Grid3X3 } from "lucide-react";
import { useMemo, useState } from "react";

function ReadingSessionsContent() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState("calendar");

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth() + 1;
  const { user } = useAuth();

  const {
    data: sessions = [],
    isLoading,
    isError,
    isFetching,
  } = useMonthlySessions(user?.username, year, month);

  const { data: streak } = useReadingStreak(true, user);

  const handleYearChange = (nextYear) => {
    setCurrentDate((prev) => {
      const updated = new Date(prev);
      updated.setFullYear(nextYear);
      return updated;
    });
  };

  const monthlyBooks = useMemo(() => {
    const booksMap = new Map();

    sessions.forEach((session) => {
      if (!session.book) return;

      const bookId =
        session.book_id || session.book.slug || session.book.title;
      const pagesRead =
        session.end_page && session.start_page
          ? Math.max(0, session.end_page - session.start_page)
          : 0;

      if (!booksMap.has(bookId)) {
        booksMap.set(bookId, {
          id: bookId,
          title: session.book.title,
          cover: session.book.image_link || session.book.coverUrl,
          totalPagesRead: pagesRead,
          totalPages: session.book.pages_count,
          slug: session.book.slug,
        });
      } else {
        const existing = booksMap.get(bookId);
        existing.totalPagesRead += pagesRead;
      }
    });

    return Array.from(booksMap.values());
  }, [sessions]);

  return (
    <div className="flex items-start gap-0 w-full bg-[#0D0B0C] flex-1 h-full overflow-hidden z-20">
      <Sidebar username={user?.username} />

      <main className="flex-1 h-full overflow-y-auto p-8 text-white">
        <div className="max-w-6xl mx-auto flex flex-col gap-6">
          <ReadingStreakCard />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Календар читання
              </h1>
              <p className="text-sm text-zinc-400 mt-1">
                Ваша читацька активність по днях
              </p>
            </div>

            <div className="inline-flex rounded-xl border border-zinc-800 bg-[#141113] p-1">
              <button
                type="button"
                onClick={() => setViewMode("calendar")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  viewMode === "calendar"
                    ? "bg-[#FF4B6B] text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <CalendarDays className="h-3.5 w-3.5" />
                <span>Календар</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode("year")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  viewMode === "year"
                    ? "bg-[#FF4B6B] text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <Grid3X3 className="h-3.5 w-3.5" />
                <span>Рік (GitHub)</span>
              </button>
            </div>
          </div>

          {viewMode === "calendar" ? (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
              <div className="lg:col-span-3">
                <ReadingCalendar
                  username={user?.username}
                  currentDate={currentDate}
                  setCurrentDate={setCurrentDate}
                  sessions={sessions}
                  freezeDays={streak?.freezes || []}
                  isLoading={isLoading}
                  isError={isError}
                  isFetching={isFetching}
                />
              </div>
              <ReadingBooksInMonth
                monthlyBooks={monthlyBooks}
                isLoading={isLoading}
              />
            </div>
          ) : (
            <ReadingYearHeatmap
              year={year}
              onChangeYear={handleYearChange}
              sessions={sessions}
              freezeDays={streak?.freeze_days || []}
              isLoading={isLoading}
            />
          )}
        </div>
      </main>
    </div>
  );
}

const ProtectedReadingSessionsPage = withAuth(ReadingSessionsContent);

export default function UserReadingSessionsPage() {
  return <ProtectedReadingSessionsPage />;
}
"use client";

import { useMemo, useState } from "react";
import { YearHitmapFooter, YearHitmapHeader } from "./ui/reading-year";

const KYIV_TZ = "Europe/Kyiv";
const MONTH_LABELS_UA = [
  "Січ", "Лют", "Бер", "Кві", "Тра", "Чер", "Лип", "Сер", "Вер", "Жов", "Лис", "Гру"];
const WEEKDAY_LABELS_UA = ["Пн", "", "Ср", "", "Пт", "", "Нд"];

function toKyivDateKey(dateInput) {
  if (!dateInput) return null;
  const parsed = new Date(dateInput);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString("sv-SE", { timeZone: KYIV_TZ });
}

function getKyivTodayParts() {
    const iso = new Date().toLocaleDateString("sv-SE", { timeZone: KYIV_TZ })
    const [y, m, d] = iso.split("-").map(Number);
    return {
        year: y,
        month: m,
        day: d,
        iso,
        utcDate: new Date(Date.UTC(y, m - 1, d))
    }
}

function formatIsoDateUtc(year, monthIndex, day) {
  const m = String(monthIndex + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}


function getIntensityClass(count, isFrozen = false) {
  if (count <= 0) {
    if (isFrozen) {
      return "bg-sky-500/20 border border-sky-400/40";
    }
    return "bg-zinc-800/60 border border-zinc-700/40";
  }
  if (count === 1) {
    return "bg-[#FF4B6B]/35 border border-[#FF4B6B]/45";
  }
  if (count === 2) {
    return "bg-[#FF4B6B]/60 border border-[#FF4B6B]/70";
  }
  if (count === 3) {
    return "bg-[#be123c] border border-[#e11d48]/80";
  }
  return "bg-[#6b0d26] border border-[#9f1239]";
}

export function ReadingYearHeatmap({
  year,
  onChangeYear,
  sessions = [],
  freezeDays = [],
  isLoading = false,
}) {
  const [hoveredDay, setHoveredDay] = useState(null);

  const { countsByDate, frozenSet, totalSessionsInYear, activeDaysCount } =
    useMemo(() => {
      const map = new Map();
      let total = 0;

      for (const s of sessions) {
        const key =
          toKyivDateKey(s.ended_at) || toKyivDateKey(s.started_at);
        if (!key) continue;
        if (!key.startsWith(`${year}-`)) continue;

        map.set(key, (map.get(key) || 0) + 1);
        total += 1;
      }

      const frozen = new Set(
        (freezeDays || [])
          .map((item) => item?.frozen_date)
          .filter((d) => typeof d === "string" && d.startsWith(`${year}-`))
      );

      return {
        countsByDate: map,
        frozenSet: frozen,
        totalSessionsInYear: total,
        activeDaysCount: map.size,
      };
    }, [sessions, freezeDays, year]);

  const { weeks, monthMarkers } = useMemo(() => {
    const todayParts = getKyivTodayParts();
    const jan1 = new Date(Date.UTC(year, 0, 1));

    const endLimit = year === todayParts.year 
        ? todayParts.utcDate 
        : year > todayParts.year 
        ? new Date(Date.UTC(todayParts.year, todayParts.month - 1, todayParts.day))
        : new Date(Date.UTC(year, 11, 31))

    if (jan1 > endLimit) {
        return { weeks: [], monthMarkers: [] }
    }

    const startOffset = (jan1.getUTCDay() + 6) % 7;
    const gridStart = new Date(jan1);
    gridStart.setUTCDate(jan1.getUTCDate() - startOffset);

    const weekColumns = [];
    const markers = [];
    const seenMonths = new Set();

    const cursor = new Date(gridStart);
    let weekIndex = 0;

    while (cursor <= endLimit) {
      const days = [];

      for (let d = 0; d < 7; d += 1) {
        const current = new Date(cursor);
        const y = current.getUTCFullYear();
        const m = current.getUTCMonth();
        const dayNum = current.getUTCDate();
        const isoDate = formatIsoDateUtc(y, m, dayNum);

        const isVisibleDay = y === year && current <= endLimit;

        if (isVisibleDay && dayNum <= 7 && !seenMonths.has(m)) {
            seenMonths.add(m);
            markers.push({ monthIndex: m, weekIndex });
        }

        const count = isVisibleDay ? countsByDate.get(isoDate) || 0 : 0;
        const isFrozen = isVisibleDay ? frozenSet.has(isoDate) : false;

        days.push({
          date: isoDate,
          visible: isVisibleDay,
          count,
          isFrozen,
        });

        cursor.setUTCDate(cursor.getUTCDate() + 1);
      }

      weekColumns.push(days);
      weekIndex += 1;
    }

    return { weeks: weekColumns, monthMarkers: markers };
  }, [year, countsByDate, frozenSet]);

  if (isLoading) {
    return (
      <div className="h-44 w-full animate-pulse rounded-2xl border border-zinc-800/80 bg-[#141113]" />
    );
  }

  return (
    <div className="rounded-2xl border border-zinc-800/80 bg-[#141113] p-5 text-white">
      <YearHitmapHeader onChangeYear={ onChangeYear } year={ year } totalSessionsInYear={ totalSessionsInYear }
      activeDaysCount={ activeDaysCount } hoveredDay={ hoveredDay } />

      <div className="overflow-x-auto pb-2">
        <div className="inline-block min-w-max">
          <div className="relative mb-1.5 ml-8 h-4 text-[11px] text-zinc-500">
            {monthMarkers.map((m) => (
              <span
                key={m.monthIndex}
                style={{ left: `${m.weekIndex * 16}px` }}
                className="absolute top-0"
              >
                {MONTH_LABELS_UA[m.monthIndex]}
              </span>
            ))}
          </div>

          <div className="flex gap-2">
            <div className="flex w-6 flex-col justify-between py-0.5 text-[10px] text-zinc-500">
              {WEEKDAY_LABELS_UA.map((label, idx) => (
                <span key={idx} className="flex h-3 items-center leading-none">
                  {label}
                </span>
              ))}
            </div>

            <div className="flex gap-1">
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1">
                  {week.map((day) => {
                    if (!day.visible) {
                        return (
                        <div
                            key={day.date}
                            className="h-3 w-3 rounded-[3px] bg-transparent pointer-events-none"
                        />
                        );
                    }

                    return (
                        <button
                        key={day.date}
                        type="button"
                        onMouseEnter={() => setHoveredDay(day)}
                        onMouseLeave={() => setHoveredDay(null)}
                        onClick={() => setHoveredDay(day)}
                        title={`${day.date}: ${day.count} сесій`}
                        className={`h-3 w-3 rounded-[3px] cursor-pointer transition-transform hover:scale-125 
                          focus:outline-none ${getIntensityClass(
                            day.count,
                            day.isFrozen
                        )}`}
                        />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <YearHitmapFooter frozenSet={ frozenSet } year={ year } />
    </div>
  );
}
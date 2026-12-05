import React from 'react'
import { ChangeYear } from './ChangeYear'

export const YearHitmapHeader = ({ onChangeYear, year, totalSessionsInYear, activeDaysCount, hoveredDay }) => {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
            <ChangeYear onChangeYear={ onChangeYear } year={ year } />
            <span className="text-xs text-zinc-400">
                <strong className="font-semibold text-zinc-100">
                    { totalSessionsInYear }
                </strong>{" "}
                сесій за рік ·{" "}
                <strong className="font-semibold text-zinc-100">
                    { activeDaysCount }
                </strong>{" "}
                активних днів
            </span>
        </div>
        
        <div className="min-h-5 text-xs text-zinc-400">
            {hoveredDay ? (
                <span>
                    <strong className="text-zinc-200">{hoveredDay.date}</strong>:{" "}
                    {hoveredDay.count}{" "}
                    {hoveredDay.count === 1
                    ? "сесія"
                    : hoveredDay.count >= 2 && hoveredDay.count <= 4
                    ? "сесії"
                    : "сесій"}
                    {hoveredDay.isFrozen ? " · заморожений день" : ""}
                </span>
                ) : (
                    <span>Наведіть на день, щоб побачити деталі</span>
                )}
        </div>
    </div>
  )
}

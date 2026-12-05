import { ChevronLeft, ChevronRight } from 'lucide-react'

export const ChangeYear = ({ onChangeYear, year }) => {
    return (
    <div className="flex items-center gap-1 rounded-xl border border-zinc-800 bg-[#0D0B0C] p-1">
        <button
        type="button"
        onClick={() => onChangeYear(year - 1)}
        className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
        aria-label="Попередній рік"
        >
            <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="px-2.5 text-sm font-semibold text-white">
            {year}
        </span>
        
        <button
        type="button"
        onClick={() => onChangeYear(year + 1)}
        className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
        aria-label="Наступний рік"
        >
            <ChevronRight  className="h-4 w-4" />
        </button>
    </div>
    )
}

import { Snowflake } from "lucide-react"
import { YearHitmapLabel } from "./YearHitmapLabel"

export const YearHitmapFooter = ({ frozenSet, year }) => {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/70 pt-3 
    text-[11px] text-zinc-400">
      {frozenSet.size > 0 ? (
        <span className="inline-flex items-center gap-1.5 text-sky-300">
          <Snowflake className="h-3.5 w-3.5" />
          Заморожених днів у {year}: {frozenSet.size}
        </span>
        ) : (
          <span>Більше сесій — темніший колір квадрата</span>
        )}
        <YearHitmapLabel />
      </div>  
  )

}

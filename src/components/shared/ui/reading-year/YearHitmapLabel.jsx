const LEGENDS_DATA = [
    {
        id: 1,
        border: "border-zinc-700/40",
        bg: "bg-zinc-800/60"
    },
    {
        id: 2,
        border: "border-[#FF4B6B]/45",
        bg: "bg-[#FF4B6B]/35"
    },
    {
        id: 3,
        border: "border-[#FF4B6B]/70",
        bg: "bg-[#FF4B6B]/60"
    },
    {
        id: 4,
        border: "border-[#e11d48]/80",
        bg: "bg-[#be123c]"
    },
    {
        id: 5,
        border: "border-[#9f1239]",
        bg: "bg-[#6b0d26]"
    }
]



export const YearHitmapLabel = () => {
  return (
    <div className="flex items-center gap-1.5">
        <span>Менше</span>
        { LEGENDS_DATA.map((legend) => (
            <span className={`h-3 w-3 rounded-[3px] ${legend.bg} border ${legend.border}`} key={legend.id} />
        )) }
        <span>Більше</span>
    </div>
  )
}

"use client";


export function StreakRecoveryModal({
    streak, onFreeze, onDecline, isLoading, error
}) {
    if (!streak?.requires_freeze_decision) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-2xl border p-6 shadow-2xl border-[#30262A] bg-[#141113]">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-3xl bg-[#F43F5E]/10">
                    ❄️
                </div>

                <h2 className="mb-2 text-xl font-semibold text-white">
                    Збережи свій streak!
                </h2>

                <p className="mb-5 text-sm leading-6 text-gray-400">
                    Ти пропустив { streak.missed_days } днів читання.
                    Використай заморозки, щоб зберегти свою серію!
                </p>

                <div className="mb-5 space-y-3 rounded-xl p-4 bg-[#0D0B0C]">
                    <div className="flex justify-between">
                        <span className="text-sm text-gray-400">
                            Поточний streak
                        </span>
                        <span className="font-semibold text-white">
                            🔥 { streak.current_streak } днів
                        </span>
                    </div>

                    <div className="flex justify-between">
                        <span className="text-sm text-gray-400">
                            Пропущено
                        </span>
                        <span className="text-white">
                            { streak.missed_days } днів
                        </span>
                    </div>

                    <div className="flex justify-between">
                        <span className="text-sm text-gray-400">
                            Заморозки
                        </span>
                        <span className="text-[#FFAA55]">
                            ❄️ { streak.freezes_available }
                        </span>
                    </div>
                </div>

                { error && (
                    <p className="mb-4 text-sm text-red-400">
                        { error.message }
                    </p>
                ) }

                <div className="flex flex-col gap-3">
                    <button
                        onClick={ onFreeze }
                        disabled={ isLoading }
                        className="w-full rounded-xl bg-[#F43F5E] px-4 py-3 font-semibold text-white transition
                        hover:bg-[#E93654] disabled:opacity-50"
                    >
                        { isLoading ? "Оброка..." : "Заморозити дні та зберегти streak" }
                    </button>

                    <button
                        onClick={ onDecline }
                        disabled={ isLoading }
                        className="w-full rounded-xl bg-[#242024] px-4 py-3 text-sm text-gray-300 transition
                        hover:bg-[#302A2E] disabled:opacity-50"
                    >
                        Відмовитись та скинути streak
                    </button>
                </div>
            </div>
        </div>
    )
}
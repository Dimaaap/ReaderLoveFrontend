"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";


export default function StreakDetailsModal({
    isOpen,
    onClose,
    streak,
    initialTab = "freezes"
}) {
    const [activeTab, setActiveTab] = useState(initialTab);

    useEffect(() => {
        if (isOpen) {
            setActiveTab(initialTab);
        }
    }, [isOpen, initialTab])

    if (!isOpen || !streak) return null;

    const freezeDays = Array.isArray(streak.freeze_days) 
    ? [...streak.freeze_days].sort((a, b) => String(b.frozen_date).localeCompare(String(a.frozen_date)))
    : [];

    const milestones = Array.isArray(streak.milestones) 
    ? [...streak.milestones].sort((a, b) => (a.milestone_days ?? 0) - (b.milestone_days ?? 0))
    : [];

    const freezesAvailable = streak.freezes_available ?? 0;
    const maxFreezes = streak.max_freezes ?? freezesAvailable;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
            <div className="w-full max-w-lg rounded-2xl border border-zinc-800 p-5 text-zinc-100 shadow-2xl bg-[#141113]">
                <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-base font-semibold text-white">
                        Заморозки та віхи серії
                    </h3>
                    <button 
                    type="button"
                    onClick={ onClose }
                    aria-label="Закрити"
                    className="rounded-lg text-zinc-400 transition hover:text-white p-1.5 hover:bg-zinc-800">
                        <X className="h-4 w-4" />
                    </button>
                </div>

                <div className="mb-4 grid grid-cols-2 gap-2 rounded-xl p-1 border border-zinc-800/80 bg-[#0D0B0C]">
                    <button>
                        
                    </button>
                </div>
            </div>
        </div>
    )
}
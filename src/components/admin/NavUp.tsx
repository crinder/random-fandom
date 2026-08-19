'use client'
import { SlidersHorizontal, Sparkles, ChevronUp } from 'lucide-react';

interface NavUpProps {
    toggleConfig: () => void;
    configOpen: boolean;
    pathname: string;
}

export default function NavUp({ toggleConfig, configOpen, pathname }: NavUpProps) {
    return (
        <button
            onClick={toggleConfig}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all ${configOpen || pathname.startsWith('/admin')
                ? 'bg-[#8c52ff]/30 border-[#ff74c3] text-[#ff74c3]'
                : 'bg-[#0b0614] border-[#8c52ff]/30 text-gray-300 hover:text-white'
                }`}
        >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#8c52ff]" />
            <span className="hidden sm:inline">Admin</span>
            <ChevronUp className={`w-3 h-3 text-gray-400 transition-transform ${configOpen ? 'rotate-180' : ''}`} />
        </button>
    )
}
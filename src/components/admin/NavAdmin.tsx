'use client'

import { CONFIG_MENU_ITEMS } from '@/config/navigation';
import { SlidersHorizontal, X } from 'lucide-react';
import Link from 'next/link';

interface NavAdminProps {
    closeAll: () => void;
}

export default function NavAdmin({ closeAll }: NavAdminProps) {

    return (
        <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-[92vw] max-w-sm rounded-3xl bg-[#170e28]/95 backdrop-blur-xl border border-[#8c52ff]/40 p-4 shadow-2xl shadow-[#8c52ff]/30 space-y-2 animate-in fade-in slide-in-from-bottom-4 duration-200">
            <div className="flex items-center justify-between pb-2 border-b border-[#8c52ff]/20 px-2">
                <span className="text-xs font-black uppercase tracking-wider text-[#ff74c3] flex items-center gap-1.5">
                    <SlidersHorizontal className="w-3.5 h-3.5" /> Menú de Configuración
                </span>
                <button
                    onClick={closeAll}
                    className="p-1 text-gray-400 hover:text-white rounded-lg hover:bg-[#8c52ff]/20 transition-colors"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>

            <div className="grid grid-cols-1 gap-1.5 max-h-[50vh] overflow-y-auto pt-1">
                {CONFIG_MENU_ITEMS.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeAll}
                        className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-[#8c52ff]/20 text-gray-300 hover:text-white transition-all group"
                    >
                        <div className="flex flex-col">
                            <span className="text-sm font-bold text-white group-hover:text-[#ff74c3] transition-colors">
                                {item.title}
                            </span>
                            <span className="text-[11px] text-gray-400">{item.description}</span>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#0b0614] border border-[#8c52ff]/30 text-gray-400">
                            {item.badge}
                        </span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
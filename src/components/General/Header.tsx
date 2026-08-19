'use client';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export default function Header() {

    return (
        <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#8c52ff] to-[#ff74c3] flex items-center justify-center shadow-lg shadow-[#8c52ff]/30 group-hover:scale-105 transition-transform">
                <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="font-black text-2xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#8c52ff] via-[#ff74c3] to-white">
                LUCKY<span className="text-white">SLOT</span>
            </span>
        </Link>
    )


}
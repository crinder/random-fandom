'use client'

import { PUBLIC_NAV_LINKS } from '@/config/navigation';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
    Home,
    Gamepad2,
    Gift,
    Sparkles
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
    Home,
    Gamepad2,
    Gift,
};

export default function NavPublic() {
    const pathname = usePathname();

    return (
        <>
            {PUBLIC_NAV_LINKS.map((link) => {
                const Icon = ICON_MAP[link.icon] || Sparkles;
                const isActive = pathname === link.href;

                return (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${isActive
                            ? 'bg-gradient-to-r from-[#8c52ff] to-[#ff74c3] text-white shadow-lg shadow-[#8c52ff]/40'
                            : 'text-gray-300 hover:text-white hover:bg-[#8c52ff]/10'
                            }`}
                    >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="hidden sm:inline">{link.label}</span>
                    </Link>
                );
            })}
        </>
    );
}

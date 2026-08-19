'use client';

import Header from '@/components/General/Header';
import Navigation from '@/components/General/Navigation';

export function Nav() {
    return (
        <>
            <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#0b0614]/85 border-b border-[#8c52ff]/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 sm:h-20">
                        <Header />
                    </div>
                </div>
            </header>

            <Navigation />
        </>
    );
}
'use client';

import { usePathname } from 'next/navigation';
import useAdminManager from '@/hooks/admin/useAdminManager';
import NavAdmin from '../admin/NavAdmin';
import NavPublic from './NavPublic';
import NavUp from '../admin/NavUp';


export default function Navigation() {
    const pathname = usePathname();
    const { state, actions } = useAdminManager();
    const { configOpen, user, dropdownRef } = state;
    const { toggleConfig, closeAll, toggleRole } = actions;

    return (
        <div className="fixed bottom-0 md:bottom-6 inset-x-0 z-50 flex justify-center px-0 md:px-4 pointer-events-none">


            <div className="relative pointer-events-auto w-full md:w-auto" ref={dropdownRef}>

                {configOpen && user.role === 'ADMIN' && (
                    <NavAdmin closeAll={closeAll} />
                )}

                <nav className="w-full md:w-auto flex items-center justify-around md:justify-center gap-1 sm:gap-2 px-3 py-2 bg-[#0b0614]/90 md:bg-[#170e28]/85 backdrop-blur-xl border-t md:border border-[#8c52ff]/30 md:rounded-full shadow-2xl shadow-[#8c52ff]/20">

                    {/* Enlaces Públicos */}
                    <NavPublic />

                    {/* Separador Desktop */}
                    <div className="hidden sm:block h-6 w-px bg-[#8c52ff]/30 mx-1" />

                    {/* Botón Admin */}
                    {user.role === 'ADMIN' && (
                        <NavUp toggleConfig={toggleConfig} configOpen={configOpen} pathname={pathname} />
                    )}

                    {/* Switch de Rol */}
                    <button
                        onClick={toggleRole}
                        title="Alternar rol"
                        className="px-2 py-1 rounded-full text-[10px] font-mono border border-[#8c52ff]/40 bg-[#8c52ff]/10 text-gray-400 hover:text-[#ff74c3] transition-colors"
                    >
                        {user.role}
                    </button>
                </nav>

            </div>
        </div>
    );
}
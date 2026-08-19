'use client';

import { useState, useRef, useEffect } from 'react';
import { UserSession } from '@/types/navigation.type';

export const useAdminManager = () => {
    const [configOpen, setConfigOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const [user, setUser] = useState<UserSession>({
        id: 1,
        name: 'Usuario Demo',
        email: 'demo@lucky.com',
        role: 'ADMIN',
        spinsBalance: 5,
    });

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setConfigOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return {
        state: {
            configOpen,
            user,
            dropdownRef,
        },
        actions: {
            setConfigOpen,
            setUser,
            toggleConfig: () => setConfigOpen((prev) => !prev),
            closeAll: () => setConfigOpen(false),
            toggleRole: () =>
                setUser((prev) => ({
                    ...prev,
                    role: prev.role === 'ADMIN' ? 'USER' : 'ADMIN',
                })),
        },
    };
};

export default useAdminManager;
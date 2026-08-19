export type UserRole = 'USER' | 'ADMIN';

export interface UserSession {
    id: number;
    name: string;
    email: string;
    role: UserRole;
    spinsBalance: number;
}

export interface NavLink {
    label: string;
    href: string;
    icon: string;
}

export interface ConfigSubItem {
    title: string;
    description: string;
    href: string;
    icon: string;
    badge: string;
}
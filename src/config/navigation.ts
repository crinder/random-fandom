import { NavLink, ConfigSubItem } from '../types/navigation.type';

// Enlaces principales visibles para todos los usuarios
export const PUBLIC_NAV_LINKS: NavLink[] = [
    { label: 'Inicio', href: '/', icon: 'Home' },
    { label: 'Juegos', href: '/game', icon: 'Gamepad2' },
    { label: 'Mis Premios', href: '/prizes', icon: 'Gift' },
];

// Opciones dentro del dropdown "Configuración" (Solo visibles si es ADMIN)
export const CONFIG_MENU_ITEMS: ConfigSubItem[] = [
    {
        title: 'Juegos Base',
        description: 'Modalidades de juego activas',
        href: '/admin/games',
        icon: 'Dices',
        badge: 'games',
    },
    {
        title: 'Categorías y Slugs',
        description: 'Temáticas (K-Pop, Anime, etc.)',
        href: '/admin/categories',
        icon: 'FolderTree',
        badge: 'categories',
    },
    {
        title: 'Planes y Precios',
        description: 'Costos y giros por plan',
        href: '/admin/plans',
        icon: 'Layers',
        badge: 'plans',
    },
    {
        title: 'Premios y Probabilidades',
        description: 'Stock, imágenes y pesos de azar',
        href: '/admin/prizes',
        icon: 'PackagePlus',
        badge: 'prizes',
    },
    {
        title: 'Sesiones y Tiradas',
        description: 'Auditoría de tickets y giros',
        href: '/admin/sessions',
        icon: 'Ticket',
        badge: 'sessions',
    },
];
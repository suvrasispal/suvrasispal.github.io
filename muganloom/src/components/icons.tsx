const svg = (d: string, filled = false) => (
  <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
export const HeartIcon = ({ filled = false }) => svg('M12 20.2 4.6 12.9a4.7 4.7 0 0 1 6.7-6.7l.7.7.7-.7a4.7 4.7 0 0 1 6.7 6.7z', filled);
export const BagIcon = () => svg('M5 8h14l1 12.5H4zM8.5 10.500V7a3.500 3.500 0 0 1 7 0v3.500');
export const UserIcon = () => svg('M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.500 20.500c.6-4 3.700-6 7.500-6s6.900 2 7.500 6');
export const MenuIcon = () => svg('M3.500 7h17M3.500 12h17M3.500 17h17');
export const CloseIcon = () => svg('m5.500 5.500 13 13M18.500 5.500l-13 13');
export const PlusIcon = () => svg('M6 12h12M12 6v12');
export const MinusIcon = () => svg('M6 12h12');
export const FilterIcon = () => svg('M4 7h9M17 7h3M4 17h3M11 17h9M15 4.500v5M9 14.500v5');

type P = { name: string; className?: string; size?: number };

const paths: Record<string, string> = {
  syringe: 'M18 2l4 4M14.5 5.5l4 4M3 21l4.5-4.5M7.5 16.5L17 7l-2-2L5.5 14.5M8 13l3 3M10.5 8.5l5 5',
  hand: 'M18 11V6a2 2 0 00-4 0M14 10V4a2 2 0 00-4 0v6M10 10.5V6a2 2 0 00-4 0v8M18 8a2 2 0 014 0v6a8 8 0 01-8 8h-2c-2.5 0-4-1-5.5-2.5L3 15a2 2 0 013-2l2 2',
  spine: 'M12 2v20M8 5h8M7.5 9h9M7 13h10M7.5 17h9M8 21h8',
  leaf: 'M11 20A7 7 0 019.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.5 2 8 0 5.5-4.8 10-10 10zM2 22c0-6 4-9 9-11',
  heart: 'M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0012 6a5.5 5.5 0 00-10 2.5c0 2.3 1.5 4 3 5.5l7 7z',
  badge: 'M12 2l2.4 2.1 3.1-.4 1 3 2.7 1.6-.9 3 .9 3-2.7 1.6-1 3-3.1-.4L12 22l-2.4-2.1-3.1.4-1-3L2.8 15.7l.9-3-.9-3 2.7-1.6 1-3 3.1.4zM8.5 12l2.5 2.5 4.5-5',
  pill: 'M10.5 20.5l10-10a4.95 4.95 0 00-7-7l-10 10a4.95 4.95 0 007 7zM8.5 8.5l7 7',
  phone: 'M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1116 0zM12 13a3 3 0 100-6 3 3 0 000 6z',
  clock: 'M12 22a10 10 0 100-20 10 10 0 000 20zM12 6v6l4 2',
  mail: 'M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zM22 6l-10 7L2 6',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  chevron: 'M6 9l6 6 6-6',
  left: 'M15 6l-6 6 6 6',
  right: 'M9 6l6 6-6 6',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M6 6l12 12M18 6L6 18',
  quote: 'M7 7h4v4c0 3-1.5 5-4 6M15 7h4v4c0 3-1.5 5-4 6',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  user: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z',
  plus: 'M12 5v14M5 12h14',
  star: 'M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z',
  calendar: 'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z',
};

export default function Icon({ name, className = '', size = 20 }: P) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={name === 'star' ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name] ?? ''} />
    </svg>
  );
}

const icons = {
  logo: (
    <>
      <path d="M12 2.7 14.5 9.5 21.3 12l-6.8 2.5L12 21.3l-2.5-6.8L2.7 12l6.8-2.5L12 2.7Z" />
      <path d="m18.2 3.8.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" />
    </>
  ),
  grid: (
    <>
      <rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.2" />
      <rect x="14" y="3.5" width="6.5" height="6.5" rx="1.2" />
      <rect x="3.5" y="14" width="6.5" height="6.5" rx="1.2" />
      <rect x="14" y="14" width="6.5" height="6.5" rx="1.2" />
    </>
  ),
  archive: (
    <>
      <path d="M4 7h16v13H4z" />
      <path d="M3 4h18v3H3zM9 12h6" />
    </>
  ),
  trash: (
    <>
      <path d="M4.5 7.5h15M9.5 11v5.5M14.5 11v5.5M8 7.5l.7 12h6.6l.7-12M9 7.5V5.2c0-.7.5-1.2 1.2-1.2h3.6c.7 0 1.2.5 1.2 1.2v2.3" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="m16 16 4 4" />
    </>
  ),
  pin: (
    <>
      <path d="m8 4 8 8M6.5 9.5l8-8 3 3-8 8M9 13l-5 7 7-5" />
    </>
  ),
  edit: (
    <>
      <path d="m4 16.5-.8 4.3 4.3-.8L19 8.5 15.5 5 4 16.5Z" />
      <path d="m13.8 6.7 3.5 3.5" />
    </>
  ),
  restore: (
    <>
      <path d="M4 8v5h5" />
      <path d="M5 13a7 7 0 1 0 2-7" />
    </>
  ),
  more: (
    <>
      <circle cx="5" cy="12" r="1" fill="currentColor" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
      <circle cx="19" cy="12" r="1" fill="currentColor" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  logout: (
    <>
      <path d="M10 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20H10" />
      <path d="M14 8l4 4-4 4M8.5 12H18" />
    </>
  ),
  note: (
    <>
      <path d="M6 3.5h8.4L19 8.1v12.4H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z" />
      <path d="M14 3.5v5h5M8 13h8M8 16.5h5.5" />
    </>
  ),
  check: <path d="m5 12 4.2 4.2L19 6.5" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
};

function Icon({ name, size = 20, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

export default Icon;
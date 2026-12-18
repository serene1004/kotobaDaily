const coral = 'var(--illustration-coral)';
const yellow = 'var(--illustration-yellow)';
const green = 'var(--illustration-green)';
const paper = 'var(--illustration-paper)';
const ink = 'var(--illustration-ink)';
const ribbon = 'M5 21V5Q5 2.5 7.5 2.5H16.5Q19 2.5 19 5V21L12 16.6Z';

const icons = {
  sparkles: (
    <g stroke={ink} strokeWidth="1.5">
      <path fill={yellow} d="M10 3Q11.5 11 19 13Q11.5 14 10 22Q8 14 1 13Q8 11 10 3Z" />
      <path fill={coral} d="M18 1.5 19.5 5 23 6.5 19.5 8 18 11 16.5 8 13 6.5 16.5 5Z" />
    </g>
  ),
  palette: (
    <g stroke={ink} strokeWidth="1.6">
      <path
        fill={paper}
        d="M12 2C6 2 2 6.5 2 12s4.5 10 10 10c3 0 3.6-2.1 2.3-4-1.5-2.3.3-3.6 2.4-3.4C21 15 22 13 22 10 22 5 17 2 12 2Z"
      />
      <g strokeWidth="1">
        <circle cx="6.5" cy="13" r="2" fill={green} />
        <circle cx="10" cy="7.5" r="2" fill={yellow} />
        <circle cx="16.5" cy="8.5" r="2" fill={coral} />
      </g>
    </g>
  ),
  wrench: (
    <g stroke={ink} strokeWidth="1.6">
      <path
        fill={coral}
        d="M13 3a6.5 6.5 0 0 0-3 8l-7 6a3 3 0 0 0 4 4l6-7a6.5 6.5 0 0 0 8.5-8L17 10l-3-3 4-4.5Q15.5 1.5 13 3Z"
      />
      <circle cx="5.5" cy="18.5" r="1" fill={paper} />
    </g>
  ),
  books: (
    <g stroke={ink} strokeWidth="1.6">
      <path fill={coral} d="M3 13.5 14 11l7 3.5v4L10 22l-7-4.2Q1.4 16 3 13.5Z" />
      <path fill={paper} d="m10 18 11-3.5q-1.1 2 0 4L10 22q-1.3-2 0-4Z" />
      <path fill={yellow} d="M21 9.3 10 6l-7 3.3v4.2L14 17l7-3.7q1.4-2 0-4Z" />
      <path fill={paper} d="m3 9.3 11 3.5q-1 2 0 4.2L3 13.5q1.1-2 0-4.2Z" />
      <path fill={green} d="M3 5 14 2l7 3.5v4L10 13 3 9Q1.6 7 3 5Z" />
      <path fill={paper} d="m10 9 11-3.5q-1.1 2 0 4L10 13q-1.2-2 0-4Z" />
      <path d="m3 5 7 4" />
    </g>
  ),
  calendar: (
    <g stroke={ink} strokeWidth="1.6">
      <rect x="2.5" y="4.5" width="19" height="17" rx="3" fill={paper} />
      <path fill={coral} d="M2.5 10V7.5q0-3 3-3h13q3 0 3 3V10Z" />
      <path d="M7 2v5m10-5v5" strokeWidth="2.2" />
      <path d="M7 14h.5m4.5 0h.5m4.5 0h.5M7 17.5h.5m4.5 0h.5" stroke={coral} strokeWidth="2.3" />
    </g>
  ),
  flame: (
    <g strokeWidth="1.6">
      <path
        fill={coral}
        stroke={ink}
        d="M11 1.7c1.3 6.1-7.7 8-7.2 13a8.3 7.5 0 0 0 16.5-.8q0-4.3-3.7-7.1c.5 2-.2 3.2-1.2 3.9C16 6.8 14 3.5 11 1.7Z"
      />
      <path
        fill={yellow}
        stroke="none"
        d="M12.5 11c.2 3-4.2 4.2-4.2 7a3.8 3 0 0 0 7.6 0c0-2.5-1.5-5-3.4-7Z"
      />
    </g>
  ),
  chart: (
    <g stroke={ink} strokeWidth="1.6">
      <rect x="2" y="12" width="6.5" height="9" rx="1.8" fill={coral} />
      <rect x="8.5" y="7" width="6.5" height="14" rx="1.8" fill={yellow} />
      <rect x="15" y="2" width="6.5" height="19" rx="1.8" fill={green} />
    </g>
  ),
  book: (
    <g stroke={ink} strokeWidth="1.6">
      <path fill={green} d="M1.5 6h21v14L12 21 1.5 20Z" />
      <path fill={paper} d="M12 6Q8 3 3 4v13q5-1 9 2 4-3 9-2V4q-5-1-9 2Z" />
      <path d="M12 6v13" />
      <path fill={coral} stroke="none" d="M15 5.5 18 5v7l-1.5-1-1.5 1Z" />
    </g>
  ),
  bookmark: <path d={ribbon} fill={yellow} stroke={ink} />,
  bookmarkEmpty: <path d={ribbon} strokeWidth="2.1" />,
  search: (
    <g stroke={ink} strokeWidth="1.6">
      <path d="m14 16 5 6 3-3-6-5Z" fill={coral} />
      <circle cx="10" cy="10" r="8" fill={green} />
      <path d="M6 10q0-3 3-4" stroke={paper} strokeWidth="2.4" />
    </g>
  ),
  moon: (
    <g stroke={ink} strokeWidth="1.6">
      <path fill={yellow} d="M11 2a10 10 0 1 0 11 12Q8 17 11 2Z" />
      <path
        fill={coral}
        strokeWidth="1.2"
        d="m18 2 1.2 3.3L22 6.5l-2.8 1.2L18 11l-1.2-3.3L14 6.5l2.8-1.2Z"
      />
    </g>
  ),
  sun: (
    <g strokeWidth="1.6">
      <path
        stroke={yellow}
        strokeWidth="2.3"
        d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.6 1.6M18.4 18.4 20 20M4 20l1.6-1.6M18.4 5.6 20 4"
      />
      <circle cx="12" cy="12" r="6.5" fill={yellow} stroke={ink} />
    </g>
  ),
  home: (
    <g stroke={ink} strokeWidth="1.7">
      <path fill={paper} d="M4 10v10q0 1 1 1h14q1 0 1-1V10l-8-6Z" />
      <path fill={coral} d="M2 10 11 2.7q1-.8 2 0L22 10l-2 2.5-8-6.4-8 6.4Z" />
      <path fill={yellow} d="M9 21v-5a3 3 0 0 1 6 0v5Z" />
    </g>
  ),
  close: <path d="M5 5q7.5 6.5 14 14M19 5Q11 12 5 19" />,
  check: <path d="m3.5 12 6 6Q15 10 21 5" strokeWidth="3" />,
  arrowRight: <path d="M2 12q10-.5 19 0m-7-7 7 7-7 7" />,
  arrowUpRight: <path d="M5 19Q11 12 19 5M8 5h11v11" />,
  arrowUp: <path d="M12 21Q11.5 12 12 3M5 10l7-7 7 7" />,
  chevronDown: <path d="m5 9 7 7 7-7" />,
  reset: <path d="M3 4v6h6M3 10a9 8.5 0 1 1 2 8" />,
};

type IconProps = { name: keyof typeof icons; size?: number };

export function Icon({ name, size = 24 }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  );
}

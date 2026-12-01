type IconName = 'arrow' | 'arrow-up' | 'menu' | 'close' | 'study' | 'support' | 'tailored' | 'check'

const paths: Record<IconName, React.ReactNode> = {
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  'arrow-up': <path d="M12 19V4m-6 6 6-6 6 6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h10" />,
  close: <path d="M5 5l14 14M19 5 5 19" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  study: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m15 15 5.5 5.5M8 10.5h5M10.5 8v5" />
    </>
  ),
  support: (
    <>
      <path d="M3 12.5 8 9l4 2 5-3.5 4 3" />
      <path d="m3 12.5 6.5 6.2c.8.8 2 .8 2.8 0l1-1m-3.3-1.4 1.6 1.6M21 11.5l-5 5.4a2 2 0 0 1-2.8.1l-4.2-3.9" />
    </>
  ),
  tailored: (
    <>
      <path d="M4 7h9m4 0h3M4 17h3m4 0h9M4 12h16" />
      <circle cx="15" cy="7" r="2" />
      <circle cx="9" cy="17" r="2" />
    </>
  ),
}

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  )
}

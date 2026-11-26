/*
 * The app's own icons, from the SVGs exported off app.cyborg7.com
 * (assets/icons). Paths are untouched; the colors are currentColor so the
 * mockups set them. Default sizes and stroke widths are the ones the app
 * renders them at: 19px on the rail, 16px for New session, 14px on the
 * sidebar section headers and channel rows.
 */

type IconProps = { size?: number; className?: string };
type StrokeProps = IconProps & { strokeWidth?: number };

const base = { "aria-hidden": true, focusable: false, xmlns: "http://www.w3.org/2000/svg" } as const;
const round = { strokeLinecap: "round", strokeLinejoin: "round" } as const;

/* rail --------------------------------------------------------------- */

export function HomeIcon({ size = 19, className }: IconProps) {
  return (
    <svg {...base} {...round} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className}>
      <path d="M3 11.5L12 4l9 7.5" />
      <path d="M5 10v10h14V10" />
    </svg>
  );
}

export function ChatIcon({ size = 19, className }: IconProps) {
  return (
    <svg {...base} width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className}>
      <path d="M14.5044 11.6725C14.8499 10.9559 15.0194 10.1672 14.9989 9.372C14.9783 8.57676 14.7684 7.79789 14.3864 7.10009C14.0044 6.40229 13.4614 5.80572 12.8025 5.35991C12.1437 4.91411 11.388 4.63194 10.5981 4.53686C10.3353 3.92584 9.95327 3.3734 9.4743 2.91188C8.99533 2.45036 8.42909 2.08904 7.80874 1.84909C7.18839 1.60914 6.5264 1.49537 5.86154 1.51445C5.19667 1.53353 4.54229 1.68507 3.93672 1.9602C3.33116 2.23534 2.78657 2.62853 2.33486 3.11676C1.88314 3.60498 1.53338 4.17843 1.30605 4.80352C1.07872 5.42861 0.978399 6.09277 1.01095 6.75711C1.04351 7.42145 1.20829 8.07262 1.49564 8.67249L1.04127 10.2169C0.990463 10.3893 0.987066 10.5722 1.03143 10.7464C1.0758 10.9205 1.16629 11.0795 1.29338 11.2066C1.42047 11.3337 1.57947 11.4242 1.75365 11.4686C1.92782 11.5129 2.11073 11.5095 2.28314 11.4587L3.82752 11.0044C4.32342 11.2426 4.85507 11.3978 5.40127 11.4637C5.66663 12.0855 6.05532 12.647 6.54383 13.1143C7.03235 13.5815 7.61054 13.9449 8.24347 14.1824C8.8764 14.4198 9.55091 14.5265 10.2262 14.4959C10.9016 14.4653 11.5637 14.2981 12.1725 14.0044L13.7169 14.4587C13.8892 14.5095 14.0721 14.5129 14.2462 14.4685C14.4203 14.4242 14.5792 14.3337 14.7063 14.2067C14.8333 14.0797 14.9238 13.9208 14.9683 13.7468C15.0127 13.5727 15.0094 13.3899 14.9588 13.2175L14.5044 11.6725ZM13.4888 11.7644L14 13.5L12.265 12.9894C12.1397 12.953 12.0051 12.9672 11.89 13.0287C10.9693 13.5204 9.89294 13.633 8.8904 13.3425C7.88786 13.052 7.03842 12.3815 6.52314 11.4737C7.20775 11.4023 7.87021 11.1901 8.46896 10.8506C9.0677 10.511 9.58982 10.0514 10.0025 9.5005C10.4153 8.94963 10.7097 8.31942 10.8674 7.64939C11.025 6.97936 11.0425 6.28398 10.9188 5.60686C11.5153 5.74747 12.0715 6.02325 12.5445 6.41293C13.0175 6.80261 13.3946 7.29576 13.6468 7.85432C13.8989 8.41288 14.0194 9.02191 13.9988 9.6344C13.9782 10.2469 13.8172 10.8465 13.5281 11.3869C13.4659 11.5026 13.4518 11.6382 13.4888 11.7644Z" />
    </svg>
  );
}

/** The Cyborg profile with its two bars. */
export function AgentsIcon({ size = 19, className }: IconProps) {
  return (
    <svg {...base} width={size} height={size} viewBox="0 0 20 20" fill="none" className={className}>
      <path d="M4.88301 10.0669C3.57584 2.48846 8.33767 2.55071 10.7186 2.36397L10.6719 18.3457C7.12386 18.6569 6.00343 14.9066 5.55215 13.7395C4.47841 14.0507 4.27611 11.7943 4.12049 10.7516C3.9965 9.92092 4.60289 9.8802 4.88301 10.0669Z" stroke="currentColor" />
      <rect x="12.3681" y="2.5974" width="1.30717" height="15.4682" rx="0.653585" fill="currentColor" />
      <rect x="15.2314" y="4.80713" width="1.30717" height="11.0798" rx="0.653585" fill="currentColor" />
    </svg>
  );
}

export function TasksIcon({ size = 19, className }: IconProps) {
  return (
    <svg {...base} width={size} height={size} viewBox="0 0 28 28" fill="currentColor" className={className}>
      <path d="M4 5.25C4 4.38805 4.34241 3.5614 4.9519 2.9519C5.5614 2.34241 6.38805 2 7.25 2H20.75C21.612 2 22.4386 2.34241 23.0481 2.9519C23.6576 3.5614 24 4.38805 24 5.25V17.379C23.8793 17.459 23.7657 17.5523 23.659 17.659L22.5 18.818V5.25C22.5 4.78587 22.3156 4.34075 21.9874 4.01256C21.6592 3.68437 21.2141 3.5 20.75 3.5H7.25C6.78587 3.5 6.34075 3.68437 6.01256 4.01256C5.68437 4.34075 5.5 4.78587 5.5 5.25V22.75C5.5 23.716 6.284 24.5 7.25 24.5H15.318L16.818 26H7.25C6.38805 26 5.5614 25.6576 4.9519 25.0481C4.34241 24.4386 4 23.612 4 22.75V5.25ZM10.5 8.75C10.5 9.08152 10.3683 9.39946 10.1339 9.63388C9.89946 9.8683 9.58152 10 9.25 10C8.91848 10 8.60054 9.8683 8.36612 9.63388C8.1317 9.39946 8 9.08152 8 8.75C8 8.41848 8.1317 8.10054 8.36612 7.86612C8.60054 7.6317 8.91848 7.5 9.25 7.5C9.58152 7.5 9.89946 7.6317 10.1339 7.86612C10.3683 8.10054 10.5 8.41848 10.5 8.75ZM9.25 15.25C9.58152 15.25 9.89946 15.1183 10.1339 14.8839C10.3683 14.6495 10.5 14.3315 10.5 14C10.5 13.6685 10.3683 13.3505 10.1339 13.1161C9.89946 12.8817 9.58152 12.75 9.25 12.75C8.91848 12.75 8.60054 12.8817 8.36612 13.1161C8.1317 13.3505 8 13.6685 8 14C8 14.3315 8.1317 14.6495 8.36612 14.8839C8.60054 15.1183 8.91848 15.25 9.25 15.25ZM9.25 20.5C9.58152 20.5 9.89946 20.3683 10.1339 20.1339C10.3683 19.8995 10.5 19.5815 10.5 19.25C10.5 18.9185 10.3683 18.6005 10.1339 18.3661C9.89946 18.1317 9.58152 18 9.25 18C8.91848 18 8.60054 18.1317 8.36612 18.3661C8.1317 18.6005 8 18.9185 8 19.25C8 19.5815 8.1317 19.8995 8.36612 20.1339C8.60054 20.3683 8.91848 20.5 9.25 20.5ZM12.75 8C12.5511 8 12.3603 8.07902 12.2197 8.21967C12.079 8.36032 12 8.55109 12 8.75C12 8.94891 12.079 9.13968 12.2197 9.28033C12.3603 9.42098 12.5511 9.5 12.75 9.5H19.25C19.4489 9.5 19.6397 9.42098 19.7803 9.28033C19.921 9.13968 20 8.94891 20 8.75C20 8.55109 19.921 8.36032 19.7803 8.21967C19.6397 8.07902 19.4489 8 19.25 8H12.75ZM12 14C12 13.8011 12.079 13.6103 12.2197 13.4697C12.3603 13.329 12.5511 13.25 12.75 13.25H19.25C19.4489 13.25 19.6397 13.329 19.7803 13.4697C19.921 13.6103 20 13.8011 20 14C20 14.1989 19.921 14.3897 19.7803 14.5303C19.6397 14.671 19.4489 14.75 19.25 14.75H12.75C12.5511 14.75 12.3603 14.671 12.2197 14.5303C12.079 14.3897 12 14.1989 12 14ZM12.75 18.5C12.5511 18.5 12.3603 18.579 12.2197 18.7197C12.079 18.8603 12 19.0511 12 19.25C12 19.4489 12.079 19.6397 12.2197 19.7803C12.3603 19.921 12.5511 20 12.75 20H19.25C19.4489 20 19.6397 19.921 19.7803 19.7803C19.921 19.6397 20 19.4489 20 19.25C20 19.0511 19.921 18.8603 19.7803 18.7197C19.6397 18.579 19.4489 18.5 19.25 18.5H12.75ZM25.78 19.78L19.78 25.78C19.6394 25.9205 19.4488 25.9993 19.25 25.9993C19.0512 25.9993 18.8606 25.9205 18.72 25.78L15.722 22.782C15.5895 22.6398 15.5174 22.4518 15.5208 22.2575C15.5243 22.0632 15.603 21.8778 15.7404 21.7404C15.8778 21.603 16.0632 21.5243 16.2575 21.5208C16.4518 21.5174 16.6398 21.5895 16.782 21.722L19.25 24.189L24.72 18.719C24.7892 18.6474 24.872 18.5903 24.9635 18.551C25.055 18.5118 25.1535 18.4911 25.2531 18.4903C25.3526 18.4895 25.4514 18.5085 25.5435 18.5463C25.6357 18.584 25.7194 18.6398 25.7898 18.7102C25.8602 18.7807 25.9158 18.8644 25.9535 18.9566C25.9912 19.0488 26.0101 19.1476 26.0092 19.2472C26.0083 19.3467 25.9875 19.4451 25.9482 19.5366C25.9088 19.6281 25.8517 19.7108 25.78 19.78Z" />
    </svg>
  );
}

export function AlertsIcon({ size = 19, className }: IconProps) {
  return (
    <svg {...base} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className}>
      <path
        d="M12 3.5a5.25 5.25 0 0 0-5.25 5.25v2.5c0 1.17-.43 2.3-1.2 3.17l-.94 1.05A1 1 0 0 0 5.35 17h13.3a1 1 0 0 0 .74-1.53l-.94-1.05A4.75 4.75 0 0 1 17.25 11.25V8.75A5.25 5.25 0 0 0 12 3.5Z"
        strokeLinejoin="round"
      />
      <path d="M10 20a2 2 0 0 0 4 0" strokeLinecap="round" />
    </svg>
  );
}

/** Settings at the foot of the rail: the app ships the older lucide gear. */
export function SettingsIcon({ size = 19, className }: IconProps) {
  return (
    <svg {...base} {...round} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className}>
      <path d="M12.22 2h-.44a2 2 0 00-2 2v.18a2 2 0 01-1 1.73l-.43.25a2 2 0 01-2 0l-.15-.08a2 2 0 00-2.73.73l-.22.38a2 2 0 00.73 2.73l.15.1a2 2 0 011 1.72v.51a2 2 0 01-1 1.74l-.15.09a2 2 0 00-.73 2.73l.22.38a2 2 0 002.73.73l.15-.08a2 2 0 012 0l.43.25a2 2 0 011 1.73V20a2 2 0 002 2h.44a2 2 0 002-2v-.18a2 2 0 011-1.73l.43-.25a2 2 0 012 0l.15.08a2 2 0 002.73-.73l.22-.39a2 2 0 00-.73-2.73l-.15-.08a2 2 0 01-1-1.74v-.5a2 2 0 011-1.74l.15-.09a2 2 0 00.73-2.73l-.22-.38a2 2 0 00-2.73-.73l-.15.08a2 2 0 01-2 0l-.43-.25a2 2 0 01-1-1.73V4a2 2 0 00-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

/* sidebar ------------------------------------------------------------ */

/** The terminal on the New session button; the sessions section uses it too. */
export function SessionIcon({ size = 16, strokeWidth = 2, className }: StrokeProps) {
  return (
    <svg {...base} {...round} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} className={className}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m7 10 3 2-3 2M12 15h5" />
    </svg>
  );
}

export function ChannelsIcon({ size = 14, strokeWidth = 1.8, className }: StrokeProps) {
  return (
    <svg {...base} {...round} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} className={className}>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M10 7.5 9 16.5M15 7.5l-1 9M7.5 10.5h9M7 13.5h9" />
    </svg>
  );
}

export function BotIcon({ size = 14, strokeWidth = 1.8, className }: StrokeProps) {
  return (
    <svg {...base} {...round} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} className={className}>
      <path d="M12 8V4H8" />
      <rect width="16" height="12" x="4" y="8" rx="2" />
      <path d="M2 14h2" />
      <path d="M20 14h2" />
      <path d="M15 13v2" />
      <path d="M9 13v2" />
    </svg>
  );
}

export function HumansIcon({ size = 14, strokeWidth = 1.8, className }: StrokeProps) {
  return (
    <svg {...base} {...round} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} className={className}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

/** The slanted # in front of every channel in the sidebar. */
export function HashIcon({ size = 14, strokeWidth = 1.5, className }: StrokeProps) {
  return (
    <svg {...base} {...round} width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={strokeWidth} className={className}>
      <path d="M3 6h10M3 10h10M6.5 3L5 13M11 3L9.5 13" />
    </svg>
  );
}

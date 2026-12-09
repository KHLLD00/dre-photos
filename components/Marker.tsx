type Props = {
  className?: string;
  strokeWidth?: number;
};

export default function Marker({ className = "", strokeWidth = 2.5 }: Props) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute overflow-visible text-marker ${className}`}
    >
      <path
        d="M52 3 C80 2 98 22 97 50 C96 79 76 97 49 97 C21 97 3 78 3 49 C4 22 24 5 58 6"
        pathLength={1}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        className="marker-draw"
      />
    </svg>
  );
}

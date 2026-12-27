/** Verso em treliça de rosas, a flor que se repete por todo o deck. */
export function CardBack({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 240 414" aria-hidden="true">
      <defs>
        <pattern id={id} width="48" height="48" patternUnits="userSpaceOnUse">
          <rect width="48" height="48" fill="var(--sky)" />
          <path d="M0 0L48 48M48 0L0 48" stroke="var(--ink)" strokeWidth="1.4" />
          <g stroke="var(--ink)" strokeWidth="1.2">
            {[0, 72, 144, 216, 288].map((deg) => (
              <circle
                key={deg}
                cx="24"
                cy="17.5"
                r="5"
                fill="var(--red)"
                transform={`rotate(${deg} 24 24)`}
              />
            ))}
            <circle cx="24" cy="24" r="3.6" fill="var(--sun)" />
          </g>
        </pattern>
      </defs>
      <rect width="240" height="414" fill="var(--paper)" />
      <rect
        x="12"
        y="15"
        width="216"
        height="384"
        fill={`url(#${id})`}
        stroke="var(--ink)"
        strokeWidth="2.5"
      />
    </svg>
  );
}

export const Arrow = ({ side }: { side: "left" | "right" }) => (
  <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
    <path
      d={side === "left" ? "M12 3L5 10l7 7" : "M8 3l7 7-7 7"}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    />
  </svg>
);

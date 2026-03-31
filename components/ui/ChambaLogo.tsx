interface ChambaLogoProps {
  size?: number;
  color?: string;
}

export default function ChambaLogo({ size = 32, color = '#d46211' }: ChambaLogoProps) {
  return (
    <svg
      width={size}
      height={size * 1.2}
      viewBox="0 0 500 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Top bracket */}
      <path
        d="M 75 200 L 75 165 Q 75 150 90 150 L 410 150 Q 425 150 425 165 L 425 200"
        fill="none"
        stroke={color}
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* "chamba" text */}
      <text
        x="250"
        y="330"
        fontSize="140"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="400"
        fill={color}
        textAnchor="middle"
        letterSpacing="-2"
      >
        chamba
      </text>
      {/* Bottom bracket */}
      <path
        d="M 75 400 L 75 435 Q 75 450 90 450 L 410 450 Q 425 450 425 435 L 425 400"
        fill="none"
        stroke={color}
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

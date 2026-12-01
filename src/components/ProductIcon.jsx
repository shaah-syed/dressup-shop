export default function ProductIcon({ type, color }) {
  if (type === 'top') {
    return (
      <svg viewBox="0 0 100 100" width="100%" height="100%">
        <path
          d="M30 25 L45 18 Q50 16 55 18 L70 25 L85 40 L75 50 L70 45 L70 85 Q50 88 30 85 L30 45 L25 50 L15 40 Z"
          fill={color}
          stroke="#1a1a1a"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <path
        d="M30 20 L70 20 L72 30 L70 90 L56 90 L50 52 L44 90 L30 90 L28 30 Z"
        fill={color}
        stroke="#1a1a1a"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}
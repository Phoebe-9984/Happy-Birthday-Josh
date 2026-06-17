import { useMemo } from 'react'

const COLORS = [
  '#9333EA', '#6B21A8', '#EA580C', '#F97316', '#FB923C',
  '#F59E0B', '#FBBF24', '#4ADE80', '#38BDF8', '#F472B6',
  '#fff', '#E2D9FF',
]

function randomBetween(a, b) {
  return a + Math.random() * (b - a)
}

export default function Confetti() {
  const pieces = useMemo(() => {
    return Array.from({ length: 90 }, (_, i) => ({
      id: i,
      left: randomBetween(0, 100),
      width: randomBetween(7, 13),
      height: randomBetween(10, 18),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      duration: randomBetween(2.5, 5),
      delay: randomBetween(0, 2.5),
      rotation: randomBetween(-30, 30),
      borderRadius: Math.random() > 0.5 ? '50%' : '2px',
    }))
  }, [])

  return (
    <div className="confetti-container">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            width: p.width,
            height: p.height,
            background: p.color,
            borderRadius: p.borderRadius,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            transform: `rotate(${p.rotation}deg)`,
          }}
        />
      ))}
    </div>
  )
}

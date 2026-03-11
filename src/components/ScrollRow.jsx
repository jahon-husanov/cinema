// src/components/ScrollRow.jsx
import MovieCard from './MovieCard'

export default function ScrollRow({ title, emoji, items, onWatch, onInfo, isTv = false }) {
  return (
    <div style={{ padding: '60px 40px' }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginBottom: 28,
      }}>
        <div style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 32, letterSpacing: 2,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <span style={{
            display: 'block', width: 4, height: 28,
            background: 'var(--accent)', borderRadius: 2,
            boxShadow: '0 0 10px var(--glow)',
          }} />
          {emoji} {title}
        </div>
        <a href="#" style={{
          fontSize: 13, color: 'var(--accent)', textDecoration: 'none',
          fontWeight: 500, letterSpacing: 0.5,
        }}>Все →</a>
      </div>

      <div style={{
        display: 'flex', gap: 16,
        overflowX: 'auto',
        scrollbarWidth: 'none',
        paddingBottom: 8,
        scrollSnapType: 'x mandatory',
      }}>
        {items.length === 0
          ? Array.from({ length: 7 }).map((_, i) => (
              <div key={i} style={{
                flex: '0 0 auto', width: 180, aspectRatio: '2/3',
                borderRadius: 10,
                background: 'linear-gradient(90deg, var(--card) 25%, var(--bg3) 50%, var(--card) 75%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 1.5s infinite',
              }} />
            ))
          : items.map((m, i) => (
              <MovieCard
                key={m.id}
                movie={m}
                index={i}
                isTv={isTv}
                onWatch={onWatch}
                onInfo={onInfo}
              />
            ))
        }
      </div>
    </div>
  )
}

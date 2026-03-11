// src/components/FeaturedBanner.jsx
import { useState } from 'react'
import { IMG } from '../hooks/useTMDB'

export default function FeaturedBanner({ movie, onWatch, onInfo }) {
  const [hov, setHov] = useState(false)
  if (!movie) return null

  const title = movie.title || movie.name

  return (
    <div
      onClick={() => onInfo(movie)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        margin: '0 40px 60px',
        borderRadius: 20,
        overflow: 'hidden',
        position: 'relative',
        height: 260,
        background: 'linear-gradient(135deg, #1a0a0f, #0a0a1a)',
        border: '1px solid var(--border)',
        display: 'flex', alignItems: 'center',
        transform: hov ? 'scale(1.005)' : 'none',
        transition: 'transform 0.3s',
      }}
    >
      {/* BG */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url('${IMG}w1280${movie.backdrop_path}')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        opacity: hov ? 0.4 : 0.3,
        transition: 'opacity 0.4s',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(90deg, rgba(6,6,8,0.95) 0%, rgba(6,6,8,0.4) 100%)',
      }} />

      {/* CONTENT */}
      <div style={{ position: 'relative', padding: '40px 50px', zIndex: 2 }}>
        <div style={{
          fontSize: 11, fontWeight: 700,
          letterSpacing: 3, textTransform: 'uppercase',
          color: 'var(--gold)', marginBottom: 12,
        }}>⚡ Эксклюзив недели</div>

        <div style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 52, letterSpacing: 3,
          lineHeight: 1, marginBottom: 12,
        }}>{title}</div>

        <p style={{
          fontSize: 14, color: 'rgba(255,255,255,0.6)',
          maxWidth: 400, lineHeight: 1.6, marginBottom: 24,
        }}>
          {(movie.overview || '').slice(0, 100)}...
        </p>

        <button
          onClick={e => { e.stopPropagation(); onWatch(movie) }}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'var(--accent)', color: 'white',
            fontSize: 14, fontWeight: 600,
            padding: '12px 24px', borderRadius: 8, border: 'none',
            boxShadow: '0 8px 24px rgba(230,57,70,0.4)',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
          Смотреть сейчас
        </button>
      </div>
    </div>
  )
}

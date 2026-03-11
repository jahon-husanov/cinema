// src/components/Hero.jsx
import { useState, useEffect, useCallback } from 'react'
import { IMG } from '../hooks/useTMDB'

export default function Hero({ movies, onWatch, onInfo }) {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    if (!movies.length) return
    const interval = setInterval(() => {
      setIdx(i => (i + 1) % Math.min(movies.length, 5))
    }, 6000)
    return () => clearInterval(interval)
  }, [movies])

  if (!movies.length) return (
    <div style={{ height: '100vh', background: 'var(--bg)' }} />
  )

  const m = movies[idx]
  const year = (m.release_date || m.first_air_date || '').split('-')[0]
  const title = m.title || m.name || ''

  return (
    <div style={{
      position: 'relative', height: '100vh',
      display: 'flex', alignItems: 'flex-end',
      padding: '0 80px 100px',
      overflow: 'hidden',
    }}>
      {/* BG */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url('${IMG}w1280${m.backdrop_path}')`,
        backgroundSize: 'cover', backgroundPosition: 'center top',
        transition: 'all 1.2s cubic-bezier(0.4,0,0.2,1)',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: `
            linear-gradient(to right, rgba(6,6,8,0.95) 0%, rgba(6,6,8,0.7) 40%, rgba(6,6,8,0.2) 70%, transparent 100%),
            linear-gradient(to top, rgba(6,6,8,1) 0%, rgba(6,6,8,0.6) 30%, transparent 60%)
          `,
        }} />
      </div>

      {/* CONTENT */}
      <div key={idx} style={{
        position: 'relative', zIndex: 2,
        maxWidth: 600,
        animation: 'heroSlide 1s cubic-bezier(0.16,1,0.3,1) both',
      }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'var(--accent)', color: 'white',
          fontSize: 11, fontWeight: 700, letterSpacing: 2,
          textTransform: 'uppercase',
          padding: '6px 14px', borderRadius: 4,
          marginBottom: 20,
        }}>
          <span style={{ width: 6, height: 6, background: 'white', borderRadius: '50%', animation: 'pulse 1.5s infinite', display: 'inline-block' }} />
          🎬 Сейчас в тренде
        </div>

        <h1 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(48px, 7vw, 96px)',
          lineHeight: 0.9, letterSpacing: 2,
          marginBottom: 16,
          textShadow: '0 4px 40px rgba(0,0,0,0.8)',
        }}>{title}</h1>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
          <span style={{ color: 'var(--gold)', fontWeight: 700, fontSize: 15 }}>
            ⭐ {m.vote_average?.toFixed(1)}
          </span>
          <span style={{ width: 3, height: 3, background: 'var(--muted)', borderRadius: '50%' }} />
          <span style={{ fontSize: 13, color: 'var(--muted)' }}>{year}</span>
          <span style={{ width: 3, height: 3, background: 'var(--muted)', borderRadius: '50%' }} />
          <span style={{ fontSize: 13, color: 'var(--muted)' }}>{m.original_language?.toUpperCase()}</span>
        </div>

        <p style={{
          fontSize: 15, lineHeight: 1.7,
          color: 'rgba(240,240,248,0.7)',
          marginBottom: 32, maxWidth: 440,
        }}>
          {(m.overview || '').slice(0, 180)}{m.overview?.length > 180 ? '...' : ''}
        </p>

        <div style={{ display: 'flex', gap: 16 }}>
          <BtnPrimary onClick={() => onWatch(m)}>
            <PlayIcon /> Смотреть
          </BtnPrimary>
          <BtnSecondary onClick={() => onInfo(m)}>
            <InfoIcon /> Подробнее
          </BtnSecondary>
        </div>
      </div>

      {/* THUMBS */}
      <div style={{
        position: 'absolute', right: 60, bottom: 100,
        display: 'flex', gap: 12, zIndex: 2,
      }}>
        {movies.slice(0, 5).map((mv, i) => (
          <div
            key={mv.id}
            onClick={() => setIdx(i)}
            style={{
              width: 60, height: 85,
              borderRadius: 6,
              backgroundImage: `url('${IMG}w342${mv.poster_path}')`,
              backgroundSize: 'cover', backgroundPosition: 'center',
              border: `2px solid ${i === idx ? 'var(--accent)' : 'transparent'}`,
              opacity: i === idx ? 1 : 0.5,
              transform: i === idx ? 'scale(1)' : 'scale(0.9)',
              boxShadow: i === idx ? '0 0 20px rgba(230,57,70,0.5)' : 'none',
              transition: 'all 0.4s',
            }}
          />
        ))}
      </div>
    </div>
  )
}

function BtnPrimary({ children, onClick }) {
  const [hov, setHov] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 10,
        background: 'var(--accent)', color: 'white',
        fontSize: 15, fontWeight: 600,
        padding: '14px 28px', borderRadius: 8, border: 'none',
        boxShadow: hov ? '0 12px 40px rgba(230,57,70,0.6)' : '0 8px 30px rgba(230,57,70,0.4)',
        transform: hov ? 'translateY(-2px)' : 'none',
        transition: 'all 0.3s',
      }}
    >{children}</button>
  )
}

function BtnSecondary({ children, onClick }) {
  const [hov, setHov] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 10,
        background: hov ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.08)',
        color: 'var(--text)',
        fontSize: 15, fontWeight: 500,
        padding: '14px 28px', borderRadius: 8,
        border: `1px solid ${hov ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.12)'}`,
        backdropFilter: 'blur(10px)',
        transition: 'all 0.3s',
      }}
    >{children}</button>
  )
}

const PlayIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
)

const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" />
  </svg>
)

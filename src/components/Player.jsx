// src/components/Player.jsx
import { useEffect } from 'react'

export default function Player({ movie, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!movie) return null

  const title = movie.title || movie.name
  const type = movie.name ? 'tv' : 'movie'
  const tmdbUrl = `https://www.themoviedb.org/${type}/${movie.id}`

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 6000,
      background: '#000',
      display: 'flex', flexDirection: 'column',
      animation: 'playerIn 0.4s both',
    }}>
      {/* TOP BAR */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        padding: '20px 30px',
        display: 'flex', alignItems: 'center', gap: 16,
        background: 'linear-gradient(180deg, rgba(0,0,0,0.8) 0%, transparent 100%)',
        zIndex: 2,
      }}>
        <button
          onClick={onClose}
          style={{
            width: 40, height: 40,
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <span style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 22, letterSpacing: 2,
        }}>{title}</span>
      </div>

      {/* CENTER MESSAGE */}
      <div style={{
        flex: 1,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: 16, textAlign: 'center', padding: 20,
      }}>
        {/* Animated film reel */}
        <div style={{
          fontSize: 80, marginBottom: 8,
          animation: 'pulse 2s infinite',
        }}>🎬</div>

        <h2 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(28px, 5vw, 52px)',
          letterSpacing: 4, marginBottom: 8,
        }}>ВОСПРОИЗВЕДЕНИЕ</h2>

        <p style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(18px, 3vw, 30px)',
          letterSpacing: 2, color: 'var(--accent)',
          marginBottom: 8,
        }}>{title}</p>

        <p style={{
          color: 'rgba(255,255,255,0.55)', fontSize: 15,
          lineHeight: 1.7, maxWidth: 500,
        }}>
          Этот сайт использует публичный TMDB API для каталога фильмов.
          Прямая трансляция недоступна. Перейди на официальный стриминг-сервис
          для просмотра.
        </p>

        <div style={{ display: 'flex', gap: 12, marginTop: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
          <a
            href={tmdbUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: 'var(--accent)', color: 'white',
              fontSize: 14, fontWeight: 600,
              padding: '12px 24px', borderRadius: 8,
              textDecoration: 'none',
              boxShadow: '0 8px 24px rgba(230,57,70,0.4)',
            }}
          >
            Открыть на TMDB →
          </a>
          <button
            onClick={onClose}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              background: 'rgba(255,255,255,0.08)',
              color: 'white', fontSize: 14, fontWeight: 500,
              padding: '12px 24px', borderRadius: 8,
              border: '1px solid rgba(255,255,255,0.12)',
            }}
          >← Назад</button>
        </div>

        {/* Streaming suggestions */}
        <div style={{ marginTop: 40 }}>
          <p style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 16, letterSpacing: 1, textTransform: 'uppercase' }}>
            Доступно на
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            {['Netflix', 'Prime Video', 'Okko', 'Wink', 'Kion'].map(s => (
              <span key={s} style={{
                padding: '6px 16px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--border)',
                borderRadius: 100,
                fontSize: 13, color: 'var(--muted)',
              }}>{s}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

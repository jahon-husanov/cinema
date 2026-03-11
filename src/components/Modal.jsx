// src/components/Modal.jsx
import { useEffect, useState } from 'react'
import { IMG, tmdb } from '../hooks/useTMDB'

export default function Modal({ movie, genres, onClose, onWatch }) {
  const [details, setDetails] = useState(null)

  useEffect(() => {
    if (!movie) return
    setDetails(null)
    const type = movie.name ? 'tv' : 'movie'
    tmdb(`/${type}/${movie.id}`).then(setDetails).catch(() => {})
  }, [movie])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!movie) return null

  const title = movie.title || movie.name
  const year = (movie.release_date || movie.first_air_date || '').split('-')[0]
  const genreIds = movie.genre_ids || []
  const runtime = details?.runtime
    ? `${Math.floor(details.runtime / 60)}ч ${details.runtime % 60}м`
    : details?.episode_run_time?.[0]
      ? `~${details.episode_run_time[0]} мин/эп`
      : null

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 5000,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      animation: 'fadeIn 0.3s both',
    }}>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'absolute', inset: 0,
          background: 'rgba(0,0,0,0.85)',
          backdropFilter: 'blur(10px)',
        }}
      />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 2,
        width: '90%', maxWidth: 900,
        background: 'var(--bg3)',
        borderRadius: 20,
        border: '1px solid rgba(255,255,255,0.08)',
        overflow: 'hidden',
        boxShadow: '0 40px 100px rgba(0,0,0,0.8)',
        animation: 'modalIn 0.4s cubic-bezier(0.34,1.56,0.64,1) both',
        maxHeight: '90vh',
        overflowY: 'auto',
      }}>
        {/* HERO IMAGE */}
        <div style={{
          position: 'relative', height: 360,
          backgroundImage: `url('${IMG}w1280${movie.backdrop_path}')`,
          backgroundSize: 'cover', backgroundPosition: 'center top',
          flexShrink: 0,
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, var(--bg3) 0%, transparent 60%)',
          }} />

          {/* Close */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute', top: 16, right: 16,
              width: 36, height: 36,
              background: 'rgba(0,0,0,0.6)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '50%',
              color: 'white', fontSize: 18,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >✕</button>

          {/* Type badge */}
          <div style={{
            position: 'absolute', top: 16, left: 16,
            background: movie.name ? 'rgba(100,60,200,0.8)' : 'rgba(230,57,70,0.8)',
            backdropFilter: 'blur(4px)',
            borderRadius: 100,
            padding: '4px 12px',
            fontSize: 11, fontWeight: 700,
            letterSpacing: 1, textTransform: 'uppercase',
          }}>
            {movie.name ? '📺 Сериал' : '🎬 Фильм'}
          </div>
        </div>

        {/* BODY */}
        <div style={{ padding: '24px 32px 32px' }}>
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 48, letterSpacing: 2, lineHeight: 1,
            marginBottom: 12,
          }}>{title}</h2>

          {/* META */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16, flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--gold)', fontWeight: 700, fontSize: 15 }}>
              ⭐ {movie.vote_average?.toFixed(1)}
            </span>
            <MetaDot />
            <span style={{ fontSize: 13, color: 'var(--muted)' }}>{year}</span>
            {runtime && <><MetaDot /><span style={{ fontSize: 13, color: 'var(--muted)' }}>{runtime}</span></>}
            {movie.vote_count && (
              <><MetaDot /><span style={{ fontSize: 13, color: 'var(--muted)' }}>{movie.vote_count.toLocaleString()} оценок</span></>
            )}
          </div>

          {/* GENRES */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
            {genreIds.slice(0, 4).map(id => (
              <span key={id} style={{
                padding: '4px 12px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid var(--border)',
                borderRadius: 100,
                fontSize: 11, color: 'var(--muted)',
              }}>{genres[id] || id}</span>
            ))}
            {details?.status && (
              <span style={{
                padding: '4px 12px',
                background: 'rgba(255,209,102,0.1)',
                border: '1px solid rgba(255,209,102,0.2)',
                borderRadius: 100,
                fontSize: 11, color: 'var(--gold)',
              }}>{details.status}</span>
            )}
          </div>

          {/* OVERVIEW */}
          <p style={{
            fontSize: 14, lineHeight: 1.8,
            color: 'rgba(255,255,255,0.65)',
            marginBottom: 24,
          }}>{movie.overview || 'Описание недоступно.'}</p>

          {/* ACTIONS */}
          <div style={{ display: 'flex', gap: 12 }}>
            <ModalBtnPrimary onClick={() => { onClose(); onWatch(movie) }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              Смотреть
            </ModalBtnPrimary>
            <ModalBtnSecondary onClick={onClose}>Закрыть</ModalBtnSecondary>
          </div>
        </div>
      </div>
    </div>
  )
}

const MetaDot = () => (
  <span style={{ width: 3, height: 3, background: 'var(--muted)', borderRadius: '50%', display: 'inline-block' }} />
)

function ModalBtnPrimary({ children, onClick }) {
  const [hov, setHov] = useState(false)
  return (
    <button onClick={onClick}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 8,
        background: 'var(--accent)', color: 'white',
        fontSize: 14, fontWeight: 600,
        padding: '12px 24px', borderRadius: 8, border: 'none',
        boxShadow: hov ? '0 10px 30px rgba(230,57,70,0.5)' : '0 6px 20px rgba(230,57,70,0.3)',
        transform: hov ? 'translateY(-1px)' : 'none',
        transition: 'all 0.25s',
      }}
    >{children}</button>
  )
}

function ModalBtnSecondary({ children, onClick }) {
  const [hov, setHov] = useState(false)
  return (
    <button onClick={onClick}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 8,
        background: hov ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.06)',
        color: 'var(--text)', fontSize: 14, fontWeight: 500,
        padding: '12px 24px', borderRadius: 8,
        border: '1px solid rgba(255,255,255,0.1)',
        transition: 'all 0.25s',
      }}
    >{children}</button>
  )
}

// src/components/MovieCard.jsx
import { useState } from 'react'
import { IMG } from '../hooks/useTMDB'

export default function MovieCard({ movie, onWatch, onInfo, index = 0, isTv = false }) {
  const [hov, setHov] = useState(false)
  const title = movie.title || movie.name || 'Без названия'
  const year = (movie.release_date || movie.first_air_date || '').split('-')[0]
  const poster = movie.poster_path
    ? `${IMG}w342${movie.poster_path}`
    : `https://placehold.co/180x270/141420/7070a0?text=${encodeURIComponent(title.slice(0, 10))}`

  return (
    <div
      onClick={() => onInfo(movie)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        flex: '0 0 auto',
        width: 180,
        scrollSnapAlign: 'start',
        transform: hov ? 'translateY(-8px) scale(1.04)' : 'none',
        transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)',
        zIndex: hov ? 10 : 1,
        position: 'relative',
        animation: `cardIn 0.5s ${index * 0.05}s both`,
      }}
    >
      {/* POSTER */}
      <div style={{
        width: '100%', aspectRatio: '2/3',
        borderRadius: 10,
        backgroundImage: `url('${poster}')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        border: '1px solid var(--border)',
        overflow: 'hidden',
        position: 'relative',
        boxShadow: hov
          ? '0 20px 60px rgba(0,0,0,0.8), 0 0 30px rgba(230,57,70,0.2)'
          : '0 8px 20px rgba(0,0,0,0.4)',
        transition: 'box-shadow 0.4s',
      }}>
        {/* Gradient overlay on hover */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(6,6,8,0.9) 0%, transparent 50%)',
          opacity: hov ? 1 : 0,
          transition: 'opacity 0.3s',
        }} />

        {/* Play button */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '16px 12px 12px',
          opacity: hov ? 1 : 0,
          transition: 'opacity 0.3s',
          display: 'flex', justifyContent: 'center',
        }}>
          <button
            onClick={e => { e.stopPropagation(); onWatch(movie) }}
            style={{
              width: 36, height: 36,
              background: 'var(--accent)',
              border: 'none', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 20px rgba(230,57,70,0.6)',
              transition: 'transform 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.15)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </button>
        </div>

        {/* Rating badge */}
        {movie.vote_average > 0 && (
          <div style={{
            position: 'absolute', top: 8, right: 8,
            background: 'rgba(0,0,0,0.75)',
            backdropFilter: 'blur(4px)',
            borderRadius: 6,
            padding: '3px 7px',
            fontSize: 11, fontWeight: 700,
            color: 'var(--gold)',
            border: '1px solid rgba(255,209,102,0.2)',
          }}>
            ⭐ {movie.vote_average.toFixed(1)}
          </div>
        )}
      </div>

      {/* INFO */}
      <div style={{ padding: '10px 2px 0' }}>
        <div style={{
          fontSize: 13, fontWeight: 600,
          whiteSpace: 'nowrap', overflow: 'hidden',
          textOverflow: 'ellipsis', marginBottom: 4,
        }}>{title}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--muted)' }}>
          {year && <span>{year}</span>}
          {year && (isTv) && <span>•</span>}
          {isTv && <span>Сериал</span>}
        </div>
      </div>
    </div>
  )
}

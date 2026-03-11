// src/components/Top10.jsx
import { useState } from 'react'
import { IMG } from '../hooks/useTMDB'

export default function Top10({ movies, onInfo }) {
  return (
    <div style={{ padding: '60px 40px' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12,
        marginBottom: 28,
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: 32, letterSpacing: 2,
      }}>
        <span style={{
          display: 'block', width: 4, height: 28,
          background: 'var(--accent)', borderRadius: 2,
          boxShadow: '0 0 10px var(--glow)',
        }} />
        🏆 Топ-10 этой недели
      </div>

      <div style={{
        display: 'flex', gap: 30,
        overflowX: 'auto', scrollbarWidth: 'none',
        paddingLeft: 30, paddingBottom: 8,
      }}>
        {movies.map((m, i) => (
          <Top10Card key={m.id} movie={m} rank={i + 1} onInfo={onInfo} />
        ))}
      </div>
    </div>
  )
}

function Top10Card({ movie, rank, onInfo }) {
  const [hov, setHov] = useState(false)
  const poster = movie.poster_path ? `${IMG}w342${movie.poster_path}` : ''

  return (
    <div
      onClick={() => onInfo(movie)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        flex: '0 0 auto', width: 200,
        position: 'relative',
        transform: hov ? 'translateY(-8px) scale(1.04)' : 'none',
        transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)',
        zIndex: hov ? 10 : 1,
      }}
    >
      {/* BIG NUMBER */}
      <div style={{
        position: 'absolute',
        bottom: 30, left: -20,
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: 120, lineHeight: 1,
        color: 'var(--bg)',
        WebkitTextStroke: '3px rgba(255,255,255,0.15)',
        zIndex: 0, userSelect: 'none',
      }}>{rank}</div>

      {/* POSTER */}
      <div style={{
        position: 'relative', zIndex: 1,
        width: '100%', aspectRatio: '2/3',
        borderRadius: 10,
        backgroundImage: `url('${poster}')`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        border: '1px solid var(--border)',
        boxShadow: hov
          ? '0 20px 60px rgba(0,0,0,0.8), 0 0 30px rgba(230,57,70,0.2)'
          : '0 10px 40px rgba(0,0,0,0.5)',
        transition: 'box-shadow 0.4s',
      }} />

      <div style={{ padding: '10px 2px 0', position: 'relative', zIndex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {movie.title || movie.name}
        </div>
        <div style={{ fontSize: 11, color: 'var(--gold)', marginTop: 3 }}>
          ⭐ {movie.vote_average?.toFixed(1)}
        </div>
      </div>
    </div>
  )
}

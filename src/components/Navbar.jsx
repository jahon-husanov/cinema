// src/components/Navbar.jsx
import { useState, useEffect } from 'react'

const NAV_LINKS = ['Главная', 'Фильмы', 'Сериалы', 'Топ-10', 'Новинки']

export default function Navbar({ onSearch, activeTab, setActiveTab }) {
  const [scrolled, setScrolled] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleInput = (e) => {
    setQuery(e.target.value)
    onSearch(e.target.value)
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0,
      zIndex: 1000,
      padding: '0 40px',
      height: 70,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: scrolled
        ? 'rgba(6,6,8,0.97)'
        : 'linear-gradient(180deg, rgba(6,6,8,0.95) 0%, transparent 100%)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--border)',
      transition: 'background 0.3s',
    }}>
      <a href="#" style={{
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: 28, letterSpacing: 4,
        color: 'var(--accent)', textDecoration: 'none',
        textShadow: '0 0 30px var(--glow)',
        position: 'relative',
      }}>
        CINEVERSE
        <span style={{
          fontSize: 8, color: 'var(--gold)',
          position: 'absolute', top: 4, right: -14,
          animation: 'pulse 2s infinite',
        }}>●</span>
      </a>

      <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
        {NAV_LINKS.map(link => (
          <a
            key={link}
            href="#"
            onClick={e => { e.preventDefault(); setActiveTab(link) }}
            style={{
              color: activeTab === link ? 'var(--accent)' : 'var(--muted)',
              textDecoration: 'none',
              fontSize: 14, fontWeight: 500,
              letterSpacing: 0.5,
              transition: 'color 0.3s',
            }}
          >
            {link}
          </a>
        ))}
      </div>

      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        background: 'rgba(255,255,255,0.05)',
        border: `1px solid ${query ? 'var(--accent)' : 'var(--border)'}`,
        borderRadius: 100,
        padding: '8px 16px',
        boxShadow: query ? '0 0 20px rgba(230,57,70,0.2)' : 'none',
        transition: 'all 0.3s',
      }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2">
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={handleInput}
          placeholder="Поиск фильмов..."
          style={{
            background: 'none', border: 'none', outline: 'none',
            color: 'var(--text)', fontFamily: "'Outfit', sans-serif",
            fontSize: 14, width: 200,
          }}
        />
      </div>
    </nav>
  )
}

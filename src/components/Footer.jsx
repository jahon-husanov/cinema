// src/components/Footer.jsx

const FOOTER_LINKS = {
  Навигация: ['Главная', 'Фильмы', 'Сериалы', 'Аниме', 'Топ-10'],
  Жанры: ['Боевики', 'Комедии', 'Триллеры', 'Драмы', 'Фантастика'],
}

export default function Footer() {
  return (
    <>
      <footer style={{
        marginTop: 60,
        padding: 40,
        borderTop: '1px solid var(--border)',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: 40,
      }}>
        <div>
          <div style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 36, letterSpacing: 4,
            color: 'var(--accent)', marginBottom: 12,
          }}>CINEVERSE</div>
          <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.8 }}>
            Кино без границ. Тысячи фильмов и сериалов доступны прямо сейчас.
            Наслаждайтесь лучшим контентом в отличном качестве.
          </p>
        </div>
        {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
          <div key={heading}>
            <h4 style={{
              fontSize: 11, textTransform: 'uppercase',
              letterSpacing: 2, color: 'var(--muted)', marginBottom: 16,
            }}>{heading}</h4>
            {links.map(l => (
              <a key={l} href="#" style={{
                display: 'block', fontSize: 14,
                color: 'rgba(255,255,255,0.5)',
                textDecoration: 'none', marginBottom: 10,
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--text)'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.5)'}
              >{l}</a>
            ))}
          </div>
        ))}
      </footer>
      <div style={{
        padding: '20px 40px',
        borderTop: '1px solid var(--border)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontSize: 12, color: 'var(--muted)',
      }}>
        <span>© 2026 CINEVERSE. Создан с ❤️ для киноманов</span>
        <span>Данные предоставлены TMDB API</span>
      </div>
    </>
  )
}

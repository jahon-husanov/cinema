// src/components/GenreFilter.jsx
import { useState } from 'react'

export default function GenreFilter({ genres, onFilter }) {
  const [active, setActive] = useState(0)

  const select = (id, name) => {
    setActive(id)
    onFilter(id, name)
  }

  const list = [{ id: 0, name: 'Все' }, ...genres]

  return (
    <div style={{
      display: 'flex', gap: 10, flexWrap: 'wrap',
      padding: '0 40px 30px',
      overflowX: 'auto', scrollbarWidth: 'none',
    }}>
      {list.map(g => (
        <button
          key={g.id}
          onClick={() => select(g.id, g.name)}
          style={{
            padding: '8px 18px',
            borderRadius: 100,
            border: `1px solid ${active === g.id ? 'var(--accent)' : 'var(--border)'}`,
            background: active === g.id ? 'rgba(230,57,70,0.1)' : 'var(--bg3)',
            color: active === g.id ? 'var(--accent)' : 'var(--muted)',
            fontSize: 13, fontWeight: 500,
            boxShadow: active === g.id ? '0 0 15px rgba(230,57,70,0.15)' : 'none',
            transition: 'all 0.3s',
            whiteSpace: 'nowrap',
          }}
        >{g.name}</button>
      ))}
    </div>
  )
}

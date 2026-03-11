// src/components/Toast.jsx
import { useEffect, useState } from 'react'

export default function Toast({ message, onDone }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false)
      setTimeout(onDone, 400)
    }, 2400)
    return () => clearTimeout(t)
  }, [message])

  return (
    <div style={{
      position: 'fixed', bottom: 40, left: '50%',
      transform: 'translateX(-50%)',
      background: 'var(--bg3)',
      border: '1px solid var(--border)',
      borderRadius: 100,
      padding: '12px 24px',
      fontSize: 14,
      boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
      zIndex: 9999,
      whiteSpace: 'nowrap',
      animation: visible
        ? 'toastIn 0.4s cubic-bezier(0.34,1.56,0.64,1) both'
        : 'toastOut 0.4s ease both',
    }}>
      {message}
    </div>
  )
}

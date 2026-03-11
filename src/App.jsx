// src/App.jsx
import { useState, useEffect, useCallback, useRef } from 'react'
import { tmdb } from './hooks/useTMDB'

import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturedBanner from './components/FeaturedBanner'
import GenreFilter from './components/GenreFilter'
import ScrollRow from './components/ScrollRow'
import Top10 from './components/Top10'
import Modal from './components/Modal'
import Player from './components/Player'
import Toast from './components/Toast'
import Footer from './components/Footer'

// Sparkle on click
function useSparkles() {
  useEffect(() => {
    const handler = (e) => {
      for (let i = 0; i < 6; i++) {
        const el = document.createElement('div')
        const angle = (Math.PI * 2 * i) / 6
        const dist = 30 + Math.random() * 30
        el.style.cssText = `
          position:fixed; width:5px; height:5px;
          background:var(--gold); border-radius:50%;
          left:${e.clientX}px; top:${e.clientY}px;
          pointer-events:none; z-index:99997;
          --tx:${Math.cos(angle) * dist}px;
          --ty:${Math.sin(angle) * dist}px;
          animation: sparkleAnim 0.6s ease-out forwards;
        `
        document.body.appendChild(el)
        setTimeout(() => el.remove(), 700)
      }
    }
    window.addEventListener('click', handler)
    return () => window.removeEventListener('click', handler)
  }, [])
}

// Body scroll lock when modal/player open
function useLockScroll(locked) {
  useEffect(() => {
    document.body.style.overflow = locked ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [locked])
}

export default function App() {
  useSparkles()

  // DATA
  const [heroMovies, setHeroMovies] = useState([])
  const [featuredMovie, setFeaturedMovie] = useState(null)
  const [trending, setTrending] = useState([])
  const [top10, setTop10] = useState([])
  const [movies, setMovies] = useState([])
  const [series, setSeries] = useState([])
  const [newReleases, setNewReleases] = useState([])
  const [action, setAction] = useState([])
  const [scifi, setScifi] = useState([])
  const [genres, setGenres] = useState({})
  const [genreList, setGenreList] = useState([])

  // UI STATE
  const [activeTab, setActiveTab] = useState('Главная')
  const [modal, setModal] = useState(null)
  const [player, setPlayer] = useState(null)
  const [toast, setToast] = useState(null)
  const [searchResults, setSearchResults] = useState(null)

  useLockScroll(!!modal || !!player)

  // TOAST HELPER
  const showToast = useCallback((msg) => {
    setToast(msg)
  }, [])

  // INIT DATA
  useEffect(() => {
    const load = async () => {
      // Genres
      const [mg, sg] = await Promise.all([
        tmdb('/genre/movie/list'),
        tmdb('/genre/tv/list'),
      ])
      const gMap = {}
      const allG = [...(mg.genres || []), ...(sg.genres || []).filter(g => !mg.genres?.find(m => m.id === g.id))]
      allG.forEach(g => { gMap[g.id] = g.name })
      setGenres(gMap)
      setGenreList(allG.slice(0, 14))

      // All in parallel
      const [
        trendWeek, trendDay, pop, tvPop, nowPlaying, actionRes, scifiRes,
      ] = await Promise.all([
        tmdb('/trending/movie/week'),
        tmdb('/trending/all/day'),
        tmdb('/movie/popular'),
        tmdb('/tv/popular'),
        tmdb('/movie/now_playing'),
        tmdb('/discover/movie', { with_genres: 28 }),
        tmdb('/discover/movie', { with_genres: 878 }),
      ])

      const trendResults = trendWeek.results || []
      setHeroMovies(trendResults.slice(0, 5))
      setFeaturedMovie(trendResults[6] || null)
      setTrending((trendDay.results || []).slice(0, 14))
      setTop10((pop.results || []).slice(0, 10))
      setMovies((pop.results || []).slice(0, 14))
      setSeries((tvPop.results || []).slice(0, 14))
      setNewReleases((nowPlaying.results || []).slice(0, 14))
      setAction((actionRes.results || []).slice(0, 14))
      setScifi((scifiRes.results || []).slice(0, 14))
    }
    load()
  }, [])

  // SEARCH
  const searchTimeout = useRef(null)
  const handleSearch = useCallback(async (query) => {
    clearTimeout(searchTimeout.current)
    if (!query.trim()) { setSearchResults(null); return }
    searchTimeout.current = setTimeout(async () => {
      const data = await tmdb('/search/multi', { query })
      const filtered = (data.results || []).filter(m => m.media_type !== 'person' && m.poster_path)
      setSearchResults(filtered.slice(0, 14))
      showToast(filtered.length ? `Найдено: ${filtered.length}` : 'Ничего не найдено 😔')
    }, 450)
  }, [showToast])

  // GENRE FILTER
  const handleGenreFilter = useCallback(async (id, name) => {
    if (id === 0) {
      const data = await tmdb('/movie/popular')
      setMovies((data.results || []).slice(0, 14))
      showToast('Все жанры')
      return
    }
    const data = await tmdb('/discover/movie', { with_genres: id })
    setMovies((data.results || []).slice(0, 14))
    showToast(`Жанр: ${name}`)
  }, [showToast])

  const openModal = useCallback((movie) => setModal(movie), [])
  const closeModal = useCallback(() => setModal(null), [])
  const openPlayer = useCallback((movie) => {
    setPlayer(movie)
    showToast(`▶ ${movie.title || movie.name}`)
  }, [showToast])
  const closePlayer = useCallback(() => setPlayer(null), [])

  const displayMovies = searchResults || movies

  // GLOW LINE
  const GlowLine = () => (
    <div style={{
      width: '100%', height: 1,
      background: 'linear-gradient(90deg, transparent, var(--accent), transparent)',
      opacity: 0.25,
    }} />
  )

  return (
    <>
      <style>{`
        @keyframes sparkleAnim {
          to { transform: translate(var(--tx), var(--ty)) scale(0); opacity: 0; }
        }
      `}</style>

      <Cursor />

      <Navbar
        onSearch={handleSearch}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <Hero
        movies={heroMovies}
        onWatch={openPlayer}
        onInfo={openModal}
      />

      <FeaturedBanner
        movie={featuredMovie}
        onWatch={openPlayer}
        onInfo={openModal}
      />

      <GenreFilter
        genres={genreList}
        onFilter={handleGenreFilter}
      />

      <ScrollRow
        title="В тренде сегодня"
        emoji="🔥"
        items={trending}
        onWatch={openPlayer}
        onInfo={openModal}
      />

      <GlowLine />

      <Top10
        movies={top10}
        onInfo={openModal}
      />

      <GlowLine />

      <ScrollRow
        title={searchResults ? 'Результаты поиска' : 'Популярные фильмы'}
        emoji="🎬"
        items={displayMovies}
        onWatch={openPlayer}
        onInfo={openModal}
      />

      <ScrollRow
        title="Популярные сериалы"
        emoji="📺"
        items={series}
        onWatch={openPlayer}
        onInfo={openModal}
        isTv
      />

      <GlowLine />

      <ScrollRow
        title="Новые релизы"
        emoji="✨"
        items={newReleases}
        onWatch={openPlayer}
        onInfo={openModal}
      />

      <ScrollRow
        title="Боевики"
        emoji="💥"
        items={action}
        onWatch={openPlayer}
        onInfo={openModal}
      />

      <ScrollRow
        title="Фантастика"
        emoji="🚀"
        items={scifi}
        onWatch={openPlayer}
        onInfo={openModal}
      />

      <Footer />

      {/* OVERLAYS */}
      {modal && (
        <Modal
          movie={modal}
          genres={genres}
          onClose={closeModal}
          onWatch={openPlayer}
        />
      )}

      {player && (
        <Player
          movie={player}
          onClose={closePlayer}
        />
      )}

      {toast && (
        <Toast
          key={toast + Date.now()}
          message={toast}
          onDone={() => setToast(null)}
        />
      )}
    </>
  )
}

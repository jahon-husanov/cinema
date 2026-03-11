// src/hooks/useTMDB.js
const TMDB_KEY = '4e44d9029b1270a757cddc766a1bcb63'
const BASE = 'https://api.themoviedb.org/3'
export const IMG = 'https://image.tmdb.org/t/p/'

export async function tmdb(endpoint, params = {}) {
  const url = new URL(BASE + endpoint)
  url.searchParams.set('api_key', TMDB_KEY)
  url.searchParams.set('language', 'ru-RU')
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v))
  const res = await fetch(url)
  return res.json()
}

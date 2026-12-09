import { useEffect, useState } from 'react'
import { getMyWatchlist } from '../api/watchlist'
import type { Watchlist } from '../api/watchlist'
import { getErrorMessage } from '../api/client'

// 쿠키 동작 확인용 임시 화면
export default function WatchlistPage() {
  const [items, setItems] = useState<Watchlist[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    getMyWatchlist()
      .then(setItems)
      .catch((err) => setError(getErrorMessage(err)))
  }, [])

  if (error) return <p style={{ color: 'red' }}>{error}</p>

  return (
    <div>
      <h1>내 찜 목록</h1>
      <ul>
        {items.map((item) => (
          <li key={item.watchlistId}>
            {item.title} / 목표가 {item.targetPrice} / 현재가 {item.currentPrice ?? '확인 전'}
          </li>
        ))}
      </ul>
    </div>
  )
}
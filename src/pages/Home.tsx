import { useEffect, useState } from 'react'
import { getErrorMessage } from '../api/client'
import { getDeals, type GameListItem } from '../api/game'

export default function Home() {
  const [games, setGames] = useState<GameListItem[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    getDeals()
      .then((data) => setGames(data.games))
      .catch((err) => setError(getErrorMessage(err)))
  }, [])

  if (error) return <p style={{ color: 'red' }}>{error}</p>

  return (
    <div>
      <h1>할인 중인 게임</h1>
      <ul>
        {games.map((game) => (
          <li key={game.itadId}>
            {game.boxart && <img src={game.boxart} alt="" width={60} />}
            {game.title} / {game.currentPrice} / -{game.discountRate}%
          </li>
        ))}
      </ul>
    </div>
  )
}
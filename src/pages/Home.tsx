import { useEffect, useState } from 'react'
import { getErrorMessage } from '../api/client'
import { getDeals, type GameListItem } from '../api/games'
import {Link} from "react-router-dom";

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
        {games.map((games) => (
          <li key={games.itadId}>
            {games.boxart && <img src={games.boxart} alt="" width={60} />}
            <Link to={`/games/${games.itadId}`}>{games.title}</Link> / {games.currentPrice} / -{games.discountRate}%
          </li>
        ))}
      </ul>
    </div>
  )
}
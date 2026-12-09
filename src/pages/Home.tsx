import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getDeals, searchGames } from '../api/games'
import type { GameListItem, GameSearchResult } from '../api/games'
import { getErrorMessage } from '../api/client'

export default function Home() {
    const [games, setGames] = useState<GameListItem[]>([])
    const [error, setError] = useState('')
    const [keyword, setKeyword] = useState('')                      // 검색창 입력값
    const [suggestions, setSuggestions] = useState<GameSearchResult[]>([]) // 미리보기 결과

    useEffect(() => {
        getDeals()
            .then((data) => setGames(data.games))
            .catch((err) => setError(getErrorMessage(err)))
    }, [])

    // 입력이 멈춘 뒤 0.3초가 지나면 검색 (타이핑하는 동안은 요청하지 않음)
    useEffect(() => {
        const word = keyword.trim()
        if (word.length < 2) return

        let cancelled = false
        const timer = setTimeout(() => {
            searchGames(word)
                .then((result) => {
                    if (!cancelled) setSuggestions(result)
                })
                .catch(() => {
                    if (!cancelled) setSuggestions([])
                })
        }, 300)

        return () => {
            cancelled = true     // 새로 입력하면 이전 검색 결과는 버림
            clearTimeout(timer)
        }
    }, [keyword])

    if (error) return <p style={{ color: 'red' }}>{error}</p>

    const showSuggestions = keyword.trim().length >= 2 && suggestions.length > 0

    return (
        <div>
            <input
                placeholder="게임 검색 (영어, 2자 이상)"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
            />
            {showSuggestions && (
                <ul>
                    {suggestions.map((game) => (
                        <li key={game.itadId}>
                            {game.boxart && <img src={game.boxart} alt="" width={40} />}
                            <Link to={`/games/${game.itadId}`}>{game.title}</Link>
                        </li>
                    ))}
                </ul>
            )}

            <h1>할인 중인 게임</h1>
            <ul>
                {games.map((game) => (
                    <li key={game.itadId}>
                        {game.boxart && <img src={game.boxart} alt="" width={60} />}
                        <Link to={`/games/${game.itadId}`}>{game.title}</Link> / {game.currentPrice} / -{game.discountRate}%
                    </li>
                ))}
            </ul>
        </div>
    )
}
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getGameDetail } from '../api/games'
import type { GameDetail as GameDetailType } from '../api/games'
import { getErrorMessage } from '../api/client'
import PriceChart from "../components/PriceChart.tsx";

export default function GameDetail() {
    const { itadId } = useParams() // 주소의 /games/:itadId 부분
    const [game, setGame] = useState<GameDetailType | null>(null)
    const [error, setError] = useState('')

    useEffect(() => {
        if (!itadId) return
        getGameDetail(itadId)
            .then(setGame)
            .catch((err) => setError(getErrorMessage(err)))
    }, [itadId])

    if (error) return <p style={{ color: 'red' }}>{error}</p>
    if (!game) return <p>불러오는 중...</p>

    return (
        <div>
            {game.boxart && <img src={game.boxart} alt="" width={120} />}
            <h1>{game.title}</h1>
            <p>현재가 {game.currentPrice ?? '정보 없음'} (-{game.discountRate ?? 0}%)</p>
            <p>
                역대 최저가: 전체 {game.historyLow?.all ?? '-'} / 1년 {game.historyLow?.year1 ?? '-'} / 3개월 {game.historyLow?.month3 ?? '-'}
            </p>

            <h2>가격 변동</h2>
            <PriceChart history={game.priceHistory} />
            <ul>
                {game.priceHistory.map((item) => (
                    <li key={item.changedAt}>
                        {item.changedAt} / {item.price ?? '-'} (정가 {item.regularPrice ?? '-'}, -{item.discountRate ?? 0}%)
                    </li>
                ))}
            </ul>
        </div>
    )
}
import client from "./client"

// 찜 목록 한 건
export interface Watchlist {
  watchlistId: number           // 찜 ID
  itadId: string                // 게임 ID
  title: string                 // 제목
  boxart: string | null         // 이미지
  targetPrice: number           // 목표가
  currentPrice: number | null   // 현재가 (확인 전이면 null)
  lastCheckedAt: string | null  // 마지막 확인 시각
  isBelowTarget: boolean        // 목표가 이하 여부
}

export const getMyWatchlist = async (): Promise<Watchlist[]> => {
  const res = await client.get<Watchlist[]>('/api/watchlist')
  return res.data
}
import client from './client'

// 검색 결과 한 건 (백엔드 GameSearchResponse)
export interface GameSearchResult {
  itadId: string         // 게임 ID
  title: string          // 제목
  boxart: string | null  // 이미지
}

// 할인 목록 한 건 (백엔드 GameListResponse.GameListItem)
export interface GameListItem {
  itadId: string               // 게임 ID
  title: string                // 제목
  boxart: string | null        // 이미지
  currentPrice: number | null  // 현재가
  discountRate: number | null  // 할인율
  flag: string | null          // 할인 배지
}

// 할인 목록 응답 (백엔드 GameListResponse)
export interface GameList {
  games: GameListItem[]  // 현재 페이지 목록
  nextOffset: number     // 다음 페이지 시작 위치
  hasMore: boolean       // 다음 페이지 있는지
}

export const searchGames = async (title: string): Promise<GameSearchResult[]> => {
  const res = await client.get<GameSearchResult[]>('/api/games/search', { params: { title } })
  return res.data
}

export const getDeals = async (offset = 0, limit = 20): Promise<GameList> => {
  const res = await client.get<GameList>('/api/games/deals', { params: { offset, limit } })
  return res.data
}
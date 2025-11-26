export interface HistoryGame {
  id: string
  date: string
  time: string
  betAmount: number
  result: string
  winAmount: number
  playerValue: number
  dealerValue: number
  isBlackjack: boolean
  isBust: boolean
  sessionId: string
  sessionDate: string
}

export interface HistorySession {
  id: string
  date: string
  startTime: string
  endTime: string
  hands: number
  totalBet: number
  totalWin: number
  result: number
  duration: string
  winRate: number
  stats: {
    wins: number
    losses: number
    pushes: number
    blackjacks: number
    busts: number
    totalHands: number
  }
}

export interface HistoryOverallStats {
  totalHands: number
  totalBet: number
  totalWin: number
  netProfit: number
  winRate: number
  blackjacks: number
  busts: number
}

export interface HistoryPagination {
  page: number
  limit: number
  total: number
  totalPages: number
}

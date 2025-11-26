import { createSelector } from 'reselect'
import { RootState } from '@/application/providers/store'

const selectGameSlice = (state: RootState) => state.game

export const selectCurrentGame = createSelector([selectGameSlice], (game) => game.currentGame)

export const selectGameBalance = createSelector([selectGameSlice], (game) => game.balance)

export const selectGameLoading = createSelector([selectGameSlice], (game) => game.isLoading)

export const selectGameError = createSelector([selectGameSlice], (game) => game.error)

export const selectGameHistory = createSelector([selectGameSlice], (game) => game.gameHistory)

export const selectGameSnapshot = createSelector([selectGameSlice], (game) => ({
  currentGame: game.currentGame,
  balance: game.balance,
  isLoading: game.isLoading,
  error: game.error,
}))

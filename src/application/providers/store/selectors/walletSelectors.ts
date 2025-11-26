import { createSelector } from 'reselect'
import { RootState } from '@/application/providers/store'

const selectWalletSlice = (state: RootState) => state.wallet

export const selectWalletUser = createSelector([selectWalletSlice], (wallet) => wallet.user)

export const selectWalletBalance = createSelector([selectWalletSlice], (wallet) => wallet.user?.balance ?? 0)

export const selectWalletConnectionState = createSelector([selectWalletSlice], (wallet) => ({
  isConnected: wallet.isConnected,
  isConnecting: wallet.isConnecting,
  error: wallet.error,
}))

export const selectWalletIdentity = createSelector([selectWalletSlice], (wallet) => ({
  username: wallet.user?.username || 'Player',
  address: wallet.user?.walletAddress,
}))

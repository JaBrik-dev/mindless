import { configureStore } from '@reduxjs/toolkit'

import { habits } from '@entities/habit/model'
import emotionPage from '@pages/emotions-tracker/model/emotionTrackerSlice'

const store = configureStore({
    reducer: { habits, emotionPage },
    devTools: process.env.NODE_ENV !== 'production',
})

type RootState = ReturnType<typeof store.getState>
type AppDispatch = typeof store.dispatch

export default store
export type { RootState, AppDispatch }

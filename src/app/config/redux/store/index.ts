import { configureStore } from '@reduxjs/toolkit'

import { habits } from '@entities/habit/model'
import { emotionTracker } from '@pages/emotions-tracker/model'
import { tasks } from '@entities/task/model'

const store = configureStore({
    reducer: { habits, emotionTracker, tasks },
    devTools: process.env.NODE_ENV !== 'production',
})

type RootState = ReturnType<typeof store.getState>
type AppDispatch = typeof store.dispatch

export default store
export type { RootState, AppDispatch }

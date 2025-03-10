import { configureStore } from '@reduxjs/toolkit'

import { habits } from '@entities/habit/model'
import { emotionTracker } from '@pages/emotions-tracker/model'
import { tasks } from '@entities/task/model'
import { taskCategories } from '@entities/taskCategory/model'
import { emotions } from '@entities/emotion/model'
import { moods } from '@entities/mood/model'

const store = configureStore({
    reducer: { habits, emotionTracker, tasks, taskCategories, emotions, moods },
    devTools: process.env.NODE_ENV !== 'production',
})

type RootState = ReturnType<typeof store.getState>
type AppDispatch = typeof store.dispatch

export default store
export type { RootState, AppDispatch }
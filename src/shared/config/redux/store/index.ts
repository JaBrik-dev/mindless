import { configureStore } from '@reduxjs/toolkit'

import habits from '@entities/habit/model/habitsSlice'

const store = configureStore({
    reducer: habits,
    devTools: process.env.NODE_ENV !== 'production',
})

export default store

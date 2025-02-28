import { createSlice } from '@reduxjs/toolkit'

import IInitialEmotionTrackerState from './IInitialEmotionTrackerState.interface'

const initialState: IInitialEmotionTrackerState = {
    currScreenNum: 0,
    selectedMood: null,
    selectedEmotions: [],
    selectedCategory: null,
}

const emotionTrackerSlice = createSlice({
    name: 'emotionTracker',
    initialState,
    reducers: {
        changeScreen: (
            state,
            action: { payload: IInitialEmotionTrackerState['currScreenNum'] }
        ) => {
            state.currScreenNum = action.payload
        },
        setSelectedMood: (
            state,
            action: { payload: IInitialEmotionTrackerState['selectedMood'] }
        ) => {
            state.selectedMood = action.payload
        },
        setSelectedEmotions: (
            state,
            action: { payload: IInitialEmotionTrackerState['selectedEmotions'] }
        ) => {
            state.selectedEmotions = action.payload
        },
        setSelectedCategory: (
            state,
            action: { payload: IInitialEmotionTrackerState['selectedCategory'] }
        ) => {
            state.selectedCategory = action.payload
        },
    },
})

const { reducer, actions } = emotionTrackerSlice
export const {
    changeScreen,
    setSelectedCategory,
    setSelectedEmotions,
    setSelectedMood,
} = actions

export default reducer

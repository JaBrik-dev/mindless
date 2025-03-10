// export function getCurrScreenNum(state: RootState) {
//     const { currScreenNum } = state.emotionPage

import { createSelector } from '@reduxjs/toolkit'

//     return currScreenNum
// }
// export function getSendData(state: RootState) {
//     const { selectedEmotions, selectedCategory, selectedMood } =
//         state.emotionPage

//     return { selectedEmotions, selectedCategory, selectedMood }
// }

export const getCurrScreenNum = createSelector(
    (state: RootState) => state.emotionTracker,
    (state) => {
        const { currScreenNum } = state

        return currScreenNum
    }
)

export const getSendData = createSelector(
    (state: RootState) => state.emotionTracker,
    (state) => {
        const { selectedEmotions, selectedCategory, selectedMood } = state

        return { selectedEmotions, selectedCategory, selectedMood }
    }
)

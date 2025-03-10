import { createSelector } from '@reduxjs/toolkit'

export const getEmotionsState = (state: RootState) => state.emotions

export const getAllEmotions = createSelector(
    getEmotionsState,
    (state) => state.data
)

export const getEmotionById = createSelector(
    [getAllEmotions, (_: RootState, emotionId: string) => emotionId],
    (emotions, emotionId) => emotions.find((emotion) => emotion.id === emotionId)
)

export const getEmotionsStatus = createSelector(
    getEmotionsState,
    (state) => state.status
)
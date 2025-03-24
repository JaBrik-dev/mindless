import { useCallback } from 'react'

import { useAppDispatch, useAppSelector } from '@shared/lib/appHooks'
import { getSendData } from '@pages/emotions-tracker/model/selectors'
import {
    setSelectedCategory,
    setSelectedEmotions,
    setSelectedMood,
} from '@pages/emotions-tracker/model/emotionTrackerSlice'

import IInitialEmotionTrackerState from '@pages/emotions-tracker/model/IInitialEmotionTrackerState.interface'
import { trackEmotion } from '@pages/emotions-tracker/api'

function useTrackerData() {
    const data = useAppSelector(getSendData)
    const dispatch = useAppDispatch()

    const setMood = useCallback(
        (mood: IInitialEmotionTrackerState['selectedMood']) => {
            dispatch(setSelectedMood(mood))
        },
        [dispatch]
    )

    const setEmotions = useCallback(
        (emotions: IInitialEmotionTrackerState['selectedEmotions']) => {
            dispatch(setSelectedEmotions(emotions))
        },
        [dispatch]
    )

    const setCategory = useCallback(
        (category: IInitialEmotionTrackerState['selectedCategory']) => {
            dispatch(setSelectedCategory(category))
        },
        [dispatch]
    )

    const sendData = useCallback(() => {
        trackEmotion(data)
    }, [data])

    return {
        ...data,
        sendData,
        setMood,
        setEmotions,
        setCategory,
    }
}

export default useTrackerData

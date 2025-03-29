import { useCallback } from 'react'

import { useAppDispatch, useAppSelector } from '@shared/lib/appHooks'
import { getSendData } from '@pages/emotions-tracker/model/selectors'
import {
    resetTracker,
    setSelectedCategory,
    setSelectedEmotions,
    setSelectedMood,
} from '@pages/emotions-tracker/model/emotionTrackerSlice'

import IInitialEmotionTrackerState from '@pages/emotions-tracker/model/IInitialEmotionTrackerState.interface'
import { trackEmotion } from '@pages/emotions-tracker/api'
import { ITrackEmotion } from '@pages/emotions-tracker/model'
import { useNavigate } from 'react-router'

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

    const navigate = useNavigate()

    const sendData = useCallback(async () => {
        if (
            !data.selectedMood ||
            !data.selectedCategory ||
            !data.selectedEmotions
        )
            return

        const emotionsIds = data.selectedEmotions.map(({ id }) => id)

        const sendData: ITrackEmotion = {
            date: new Date(),
            moodId: data.selectedMood.id,
            categoryId: data.selectedCategory,
            emotionsIds,
        }

        return trackEmotion(sendData).then(() => {
            dispatch(resetTracker())
            navigate(-1)
        })
    }, [
        data.selectedCategory,
        data.selectedEmotions,
        data.selectedMood,
        dispatch,
        navigate,
    ])

    return {
        ...data,
        sendData,
        setMood,
        setEmotions,
        setCategory,
    }
}

export default useTrackerData

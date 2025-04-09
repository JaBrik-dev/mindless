import { emotionsSelectors } from '@entities/emotion/model'
import { Box } from '@mui/material'
import ClickableEmotion from '@pages/emotions-tracker/model/ClickableEmotion.type'
import { useCallback, useEffect, useState } from 'react'
import NextButton from '../nextButton/NextButton'
import EmotionList from '../emotionList/EmotionList'
import useTrackerData from '@pages/emotions-tracker/lib/tracker/useTrackerData'
import { useAppDispatch, useAppSelector } from '@shared/lib/appHooks'
import { fetchEmotions } from '@entities/emotion/api'

function EmotionsChooseScreen() {
    const dispatch = useAppDispatch()
    const emotionsList = useAppSelector(emotionsSelectors.getAllEmotions)

    const {
        setEmotions: setSelectedEmotions,
        selectedEmotions,
        selectedMood,
    } = useTrackerData()

    const [emotions, setEmotions] = useState<ClickableEmotion[]>([])

    useEffect(() => {
        if (!selectedMood) return

        dispatch(fetchEmotions(selectedMood?.id))
    }, [dispatch, selectedMood])

    useEffect(() => {
        if (!emotionsList.length) return

        if (emotionsList.length > 0) {
            const emotions = emotionsList.map((emotion) => {
                const isThatEmotionSelected = selectedEmotions.find(
                    ({ id }) => id === emotion.id
                )?.isActive

                return {
                    ...emotion,
                    isActive: isThatEmotionSelected ?? false,
                }
            })

            setEmotions(emotions)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [emotionsList])

    const handleChooseEmotion = useCallback((emotionId: string) => {
        setEmotions((emotions) => {
            return emotions.map(({ id, isActive, ...emotion }) => {
                if (id === emotionId) {
                    return { ...emotion, id, isActive: !isActive }
                }

                return { ...emotion, id, isActive }
            })
        })
    }, [])

    useEffect(() => {
        setSelectedEmotions(emotions.filter(({ isActive }) => isActive))
    }, [emotions, setSelectedEmotions])

    return (
        <Box paddingTop={'40px'}>
            <EmotionList
                m={'0 auto'}
                onEmotionClick={handleChooseEmotion}
                emotions={emotions}
            />
            <NextButton disabled={!selectedEmotions.length}>
                Продолжить
            </NextButton>
        </Box>
    )
}

export default EmotionsChooseScreen

import { IEmotion } from '@entities/emotion/model'
import { Box } from '@mui/material'
import ClickableEmotion from '@pages/emotions-tracker/model/ClickableEmotion.type'
import { useCallback, useEffect, useState } from 'react'
// import Emotion from '../emotion/Emotion'
import NextButton from '../nextButton/NextButton'
import EmotionList from '../emotionList/EmotionList'

const data: IEmotion[] = [
    { label: 'Спокойствие', id: '1' },
    { label: 'Усталость', id: '2' },
    { label: 'Усталость', id: '3' },
    { label: 'Усталость', id: '4' },
    { label: 'Усталость', id: '5' },
    { label: 'Усталость', id: '6' },
    { label: 'Усталость', id: '7' },
    { label: 'Усталость', id: '8' },
]

function EmotionsChooseScreen() {
    const [emotions, setEmotions] = useState<ClickableEmotion[]>([])
    const [selectedEmotions, setSelectedEmotions] = useState<string[]>([])

    useEffect(() => {
        const emotions = data.map((emotion) => ({
            ...emotion,
            isActive: false,
        }))

        setEmotions(emotions)
    }, [])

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
        const selectedEmotions = emotions
            .filter(({ isActive }) => isActive)
            .map(({ id }) => id)

        setSelectedEmotions(selectedEmotions)
    }, [emotions])

    // const items = emotions.map((emotion) => {
    //     return <Emotion emotion={emotion} onClick={handleChooseEmotion} />
    // })

    return (
        <Box paddingTop={'40px'}>
            {/* <Box
                sx={{
                    width: '80%',
                    gap: '12px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    margin: '0 auto',
                }}
            >
                {items}
            </Box> */}
            <EmotionList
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

import { useCallback, useEffect, useState } from 'react'

import { Box, Typography } from '@mui/material'
import Mood from '../mood/Mood'
import NextButton from '../nextButton/NextButton'

import ClickableMood from '@pages/emotions-tracker/model/ClickableMood.type'
import { IMood } from '@entities/mood/model'

import goodIcon from '@assets/icons/moods/good.svg'
import terribleIcon from '@assets/icons/moods/terrible.svg'
import sadIcon from '@assets/icons/moods/sad.svg'
import normalIcon from '@assets/icons/moods/normal.svg'
import useTrackerData from '@pages/emotions-tracker/lib/tracker/useTrackerData'

const data: IMood[] = [
    {
        id: 'good',
        name: 'Отличное',
        color: '#E98900',
        icon: goodIcon,
    },
    {
        id: 'normal',
        name: 'Хорошее',
        color: '#FED101',
        icon: normalIcon,
    },
    {
        id: 'sad',
        name: 'Грустное',
        color: '#3997CA',
        icon: sadIcon,
    },
    {
        id: 'terrible',
        name: 'Ужасное',
        color: '#9358A0',
        icon: terribleIcon,
    },
]

function MoodChooseScreen() {
    const { setMood, selectedMood } = useTrackerData()

    const [moods, setMoods] = useState<ClickableMood[]>([])

    useEffect(() => {
        const items = data.map((mood) => ({
            ...mood,
            isActive: mood.id === selectedMood?.id,
        }))

        setMoods(items)
    }, [selectedMood?.id])

    useEffect(() => {
        const selectedMood = moods.find(({ isActive }) => isActive)

        if (selectedMood) {
            setMood(selectedMood)
        }
    }, [moods, setMood])

    const handleChooseMood = useCallback((moodId: string) => {
        setMoods((moods) => {
            return moods.map(({ id, ...mood }) => {
                return { ...mood, id, isActive: moodId === id }
            })
        })
    }, [])

    const renderItems = moods.map((mood) => {
        return <Mood key={mood.id} mood={mood} onClick={handleChooseMood} />
    })

    return (
        <Box paddingTop={'40px'}>
            <Typography align="center" variant="h5">
                Ваше настроение сегодня?
            </Typography>

            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    margin: '0 auto',
                    gap: '16px 42px',
                    width: '70%',
                    flexWrap: 'wrap',
                    mt: '32px',
                }}
            >
                {renderItems}
            </Box>
            <NextButton disabled={!selectedMood}>Продолжить</NextButton>
        </Box>
    )
}

export default MoodChooseScreen

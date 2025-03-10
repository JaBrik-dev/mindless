import { useCallback, useEffect, useState } from 'react'

import { Box, Typography } from '@mui/material'
import Mood from '../mood/Mood'
import NextButton from '../nextButton/NextButton'

import ClickableMood from '@pages/emotions-tracker/model/ClickableMood.type'
import { moodsSelectors } from '@entities/mood/model'
import { useAppDispatch, useAppSelector } from '@shared/lib/appHooks'
import { fetchMoods } from '@entities/mood/api'
import useTrackerData from '@pages/emotions-tracker/lib/tracker/useTrackerData'

function MoodChooseScreen() {
    const dispatch = useAppDispatch()
    const moodsList = useAppSelector(moodsSelectors.getAllMoods)
    const { setMood, selectedMood } = useTrackerData()

    const [moods, setMoods] = useState<ClickableMood[]>([])

    // Fetch moods on component mount
    useEffect(() => {
        dispatch(fetchMoods())
    }, [dispatch])

    // Update local state when moods are loaded or selected mood changes
    useEffect(() => {
        if (!moodsList.length || moods.length) return

        if (moodsList.length > 0) {
            const items = moodsList.map((mood) => ({
                ...mood,
                isActive: mood.id === selectedMood?.id,
            }))

            setMoods(items)
        }
    }, [moods.length, moodsList, selectedMood?.id])

    // Update tracker data when selected mood changes
    useEffect(() => {
        const selectedMood = moods.find(({ isActive }) => isActive)

        if (selectedMood) {
            setMood(selectedMood)

            // Track the mood selection with the current date
            // Only in a real app - commented out to avoid recording every selection during development
            // dispatch(trackMood({
            //    moodId: selectedMood.id,
            //    date: new Date().toISOString()
            // }))
        }
    }, [moods, setMood, dispatch])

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

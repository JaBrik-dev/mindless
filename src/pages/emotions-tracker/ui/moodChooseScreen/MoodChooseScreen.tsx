import { useCallback, useEffect, useState } from 'react'

import { Box, Typography } from '@mui/material'
import Mood from '../mood/Mood'
import NextButton from '../nextButton/NextButton'

import ClickableMood from '@pages/emotions-tracker/model/ClickableMood.type'
import { IMood } from '@entities/mood/model'
import { fetchMoods } from '@entities/mood/api'
import useTrackerData from '@pages/emotions-tracker/lib/tracker/useTrackerData'
import { StateMachineStatuses } from '@shared/model'
import { StatusRenderer } from '@shared/ui'

function MoodChooseScreen() {
    const [moodsList, setMoodsList] = useState<IMood[]>([])
    const [status, setStatus] = useState(StateMachineStatuses.Loading)
    const { setMood, selectedMood } = useTrackerData()

    const [moods, setMoods] = useState<ClickableMood[]>([])

    // Fetch moods on component mount
    useEffect(() => {
        setStatus(StateMachineStatuses.Loading)
        fetchMoods()
            .then((resp) => {
                setMoodsList(resp.data)
                setStatus(StateMachineStatuses.Idle)
            })
            .catch(() => setStatus(StateMachineStatuses.Error))
    }, [])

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

            <StatusRenderer
                component={
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            margin: '0 auto',
                            gap: '16px 42px',
                            // width: '70%',
                            flexWrap: 'wrap',
                            mt: '32px',
                        }}
                    >
                        {renderItems}
                    </Box>
                }
                status={status}
            />

            <NextButton disabled={!selectedMood}>Продолжить</NextButton>
        </Box>
    )
}

export default MoodChooseScreen

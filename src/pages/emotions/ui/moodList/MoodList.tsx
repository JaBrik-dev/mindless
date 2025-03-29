import { Box } from '@mui/material'
import EmotionComponent from '../emotionComponent/EmotionComponent'
import { IMoodTrack } from '@entities/mood/model'
import { useEffect, useState } from 'react'
import { fetchMoodHistory } from '@entities/mood/api'
import { IDateInterval, StateMachineStatuses } from '@shared/model'
import { StatusRenderer } from '@shared/ui'

interface IMoodListProps {
    interval: Required<IDateInterval>
}

function MoodList({ interval }: IMoodListProps) {
    const [moods, setMoods] = useState<IMoodTrack[] | null>()
    const [status, setStatus] = useState(StateMachineStatuses.Loading)

    // Fetch moods and mood history data on component mount
    useEffect(() => {
        setStatus(StateMachineStatuses.Loading)
        fetchMoodHistory(interval)
            .then((resp) => {
                setMoods(resp.data)
                setStatus(StateMachineStatuses.Idle)
            })
            .catch(() => setStatus(StateMachineStatuses.Error))
    }, [interval])

    return (
        <StatusRenderer status={status} component={<View moods={moods!} />} />
    )
}
interface IViewProps {
    moods: IMoodTrack[]
}

const defaultColor = '#000'
const defaultPercents = 0

function View({ moods }: IViewProps) {
    const [firstMood, secondMood, thirdMood, lastMood] = moods

    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            <EmotionComponent
                value={firstMood?.percents ?? defaultPercents}
                color={firstMood?.color ?? defaultColor}
            />
            <Box
                sx={{
                    position: 'relative',
                }}
            >
                <EmotionComponent
                    sx={{
                        marginLeft: 'auto',
                        marginTop: '10px',
                        marginBottom: '4px',
                    }}
                    value={secondMood?.percents ?? defaultPercents}
                    color={secondMood?.color ?? defaultColor}
                />
                <EmotionComponent
                    sx={{
                        marginRight: 'auto',
                    }}
                    value={thirdMood?.percents ?? defaultPercents}
                    color={thirdMood?.color ?? defaultColor}
                />
            </Box>
            <EmotionComponent
                sx={{
                    marginTop: '19px',
                }}
                value={lastMood?.percents ?? defaultPercents}
                color={lastMood?.color ?? defaultColor}
            />
        </Box>
    )
}

export default MoodList

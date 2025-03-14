import { Box } from '@mui/material'
import EmotionComponent from '../emotionComponent/EmotionComponent'
import { IMoods } from '@entities/mood/model'
import { useEffect, useState } from 'react'
import { fetchMoodHistory } from '@entities/mood/api'
import { StateMachineStatuses } from '@shared/model'
import { StatusRenderer } from '@shared/ui'

function MoodList() {
    const [moods, setMoods] = useState<IMoods | null>()
    const [status, setStatus] = useState(StateMachineStatuses.Loading)

    // Fetch moods and mood history data on component mount
    useEffect(() => {
        setStatus(StateMachineStatuses.Loading)
        fetchMoodHistory().then((data) => {
            setMoods(data)
            setStatus(StateMachineStatuses.Idle)
        })
    }, [])

    return (
        <StatusRenderer status={status} component={<View moods={moods!} />} />
    )
}
interface IProps {
    moods: IMoods
}

function View({ moods }: IProps) {
    const { sad, terrible, good, normal } = moods

    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            <EmotionComponent
                value={terrible.percents}
                color={terrible.color}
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
                    value={sad.percents}
                    color={sad.color}
                />
                <EmotionComponent
                    sx={{
                        marginRight: 'auto',
                    }}
                    value={good.percents}
                    color={good.color}
                />
            </Box>
            <EmotionComponent
                sx={{
                    marginTop: '19px',
                }}
                value={normal.percents}
                color={normal.color}
            />
        </Box>
    )
}

// Helper function to format mood stats from the Redux store into IMoods format
// function formatMoodStats(
//     moodStats: ReturnType<typeof moodsSelectors.getMoodStatsForPeriod>
// ): IMoods {
//     // Default values in case some moods are missing
//     const defaultMoods: IMoods = {
//         good: { id: 'good', name: 'Отличное', color: '#E98900', percents: 0 },
//         normal: {
//             id: 'normal',
//             name: 'Хорошее',
//             color: '#FED101',
//             percents: 0,
//         },
//         sad: { id: 'sad', name: 'Грустное', color: '#3997CA', percents: 0 },
//         terrible: {
//             id: 'terrible',
//             name: 'Ужасное',
//             color: '#9358A0',
//             percents: 0,
//         },
//     }

//     // Update with actual values from stats if available
//     moodStats.forEach((stat) => {
//         if (stat.id in defaultMoods) {
//             defaultMoods[stat.id as keyof IMoods] = {
//                 id: stat.id as keyof IMoods,
//                 name: stat.name,
//                 color: stat.color,
//                 percents: stat.percents,
//             }
//         }
//     })

//     return defaultMoods
// }

export default MoodList

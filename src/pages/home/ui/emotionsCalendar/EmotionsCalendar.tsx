import { useState, useEffect } from 'react'
import { IEmotionListProps } from '@widgets/emotionsList/model'
import { EmotionsListComponent } from '@widgets/emotionsList/ui'
import { fetchWeeklyEmotionContainers } from '@entities/emotionContainer/api'
import { IEmotionContainer } from '@entities/emotionContainer/model'
import { Typography } from '@mui/material'
import { StateMachineStatuses } from '@shared/model'
import { StatusRenderer } from '@shared/ui'

function EmotionsCalendar({ ...props }: Omit<IEmotionListProps, 'emotions'>) {
    const [status, setStatus] = useState(StateMachineStatuses.Idle)
    const [emotions, setEmotions] = useState<IEmotionContainer[]>([])

    useEffect(() => {
        const fetchData = async () => {
            try {
                setStatus(StateMachineStatuses.Loading)
                // Fetch data for Monday (you could choose any day)
                const weekData = await fetchWeeklyEmotionContainers()
                setEmotions(weekData.data)
                setStatus(StateMachineStatuses.Idle)
            } catch (error) {
                console.error('Failed to fetch emotions:', error)
                setEmotions([])
                setStatus(StateMachineStatuses.Error)
            }
        }

        fetchData()
    }, [])

    if (status === StateMachineStatuses.Idle && emotions.length === 0) {
        return (
            <Typography textAlign="center" paddingTop={2}>
                Нет статистики, за последнюю неделю. Отмечайте своё настроение,
                чтобы здесь появилась статистика
            </Typography>
        )
    }

    return (
        <StatusRenderer
            status={status}
            component={<EmotionsListComponent {...props} emotions={emotions} />}
        />
    )
}

export default EmotionsCalendar

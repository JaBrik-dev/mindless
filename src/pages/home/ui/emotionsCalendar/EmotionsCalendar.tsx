import { useState, useEffect } from 'react'
import { IEmotionListProps } from '@widgets/emotionsList/model'
import { EmotionsListComponent } from '@widgets/emotionsList/ui'
import { fetchWeeklyEmotionContainers } from '@entities/emotionContainer/api'
import { IEmotionContainer } from '@entities/emotionContainer/model'
import { CircularProgress, Typography } from '@mui/material'

function EmotionsCalendar({ ...props }: Omit<IEmotionListProps, 'emotions'>) {
    const [loading, setLoading] = useState(true)
    const [emotions, setEmotions] = useState<IEmotionContainer[]>([])

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true)
                // Fetch data for Monday (you could choose any day)
                const weekData = await fetchWeeklyEmotionContainers()
                setEmotions(weekData.data)
            } catch (error) {
                console.error('Failed to fetch emotions:', error)
                setEmotions([])
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [])

    if (loading) {
        return <CircularProgress />
    }

    if (emotions.length === 0) {
        return (
            <Typography textAlign="center" paddingTop={2}>
                Нет статистики, за последнюю неделю. Отмечайте своё настроение,
                чтобы здесь появилась статистика
            </Typography>
        )
    }

    return <EmotionsListComponent {...props} emotions={emotions} />
}

export default EmotionsCalendar

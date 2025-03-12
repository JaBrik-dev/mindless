import { useState, useEffect } from 'react'
import { IEmotionListProps } from '@widgets/emotionsList/model'
import { EmotionsListComponent } from '@widgets/emotionsList/ui'
import { fetchEmotionContainersByDay } from '@entities/emotionContainer/api'
import { IEmotionContainer } from '@entities/emotionContainer/model'
import { CircularProgress, Box } from '@mui/material'

function EmotionsCalendar({ ...props }: Omit<IEmotionListProps, 'emotions'>) {
    const [loading, setLoading] = useState(true)
    const [emotions, setEmotions] = useState<IEmotionContainer[]>([])
    
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true)
                // Fetch data for Monday (you could choose any day)
                const mondayData = await fetchEmotionContainersByDay('monday')
                setEmotions(mondayData)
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
            <Box textAlign="center" py={2}>
                No emotion data available for this period
            </Box>
        )
    }
    
    return <EmotionsListComponent {...props} emotions={emotions} />
}

export default EmotionsCalendar
import { Box, Typography, Card, CardContent, Chip, CircularProgress } from '@mui/material'
import { useAppDispatch, useAppSelector } from '@shared/lib/appHooks'
import { fetchMoods, fetchMoodHistory } from '@entities/mood/api'
import { useEffect } from 'react'
import { moodsSelectors } from '@entities/mood/model'
import { format } from 'date-fns'
import { StateMachineStatuses } from '@shared/model'

interface MoodHistoryProps {
    title?: string
}

function MoodHistory({ title = 'История настроений' }: MoodHistoryProps) {
    const dispatch = useAppDispatch()
    const moods = useAppSelector(moodsSelectors.getAllMoods)
    const moodHistory = useAppSelector(moodsSelectors.getMoodHistory)
    const moodsStatus = useAppSelector(moodsSelectors.getMoodsStatus)
    const historyStatus = useAppSelector(moodsSelectors.getMoodHistoryStatus)
    
    const isLoading = moodsStatus === StateMachineStatuses.Loading || 
                      historyStatus === StateMachineStatuses.Loading
    
    // Fetch moods and mood history when component mounts
    useEffect(() => {
        dispatch(fetchMoods())
        dispatch(fetchMoodHistory())
    }, [dispatch])
    
    // Find the corresponding mood object for a mood record
    const getMoodById = (moodId: string) => {
        return moods.find(mood => mood.id === moodId) || {
            id: moodId,
            name: 'Неизвестное настроение',
            color: '#CCCCCC',
            icon: ''
        }
    }
    
    // Sort records by date (newest first)
    const sortedHistory = [...moodHistory].sort((a, b) => {
        return new Date(b.date).getTime() - new Date(a.date).getTime()
    })
    
    if (isLoading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
                <CircularProgress />
            </Box>
        )
    }
    
    if (!sortedHistory.length) {
        return (
            <Box sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom>
                    {title}
                </Typography>
                <Typography color="text.secondary">
                    Нет данных о настроении
                </Typography>
            </Box>
        )
    }
    
    return (
        <Box sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
                {title}
            </Typography>
            
            {sortedHistory.map(record => {
                const mood = getMoodById(record.moodId)
                const recordDate = new Date(record.date)
                
                return (
                    <Card 
                        key={record.id} 
                        sx={{ 
                            mb: 2,
                            borderLeft: `4px solid ${mood.color}`
                        }}
                    >
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Typography variant="body1">
                                    {mood.name}
                                </Typography>
                                <Chip 
                                    label={format(recordDate, 'dd.MM.yyyy')} 
                                    size="small" 
                                    variant="outlined"
                                />
                            </Box>
                        </CardContent>
                    </Card>
                )
            })}
        </Box>
    )
}

export default MoodHistory
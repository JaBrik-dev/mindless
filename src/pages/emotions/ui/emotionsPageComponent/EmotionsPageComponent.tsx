import { useState, useEffect, useCallback } from 'react'
import { Box, Typography } from '@mui/material'
import MoodList from '../moodList/MoodList'
import { EmotionsListComponent } from '@widgets/emotionsList/ui'
import { fetchEmotionCategoryContainers } from '@entities/emotionContainer/api'
import { IEmotionContainer } from '@entities/emotionContainer/model'
import MenuLayout from '@shared/ui/menuLayout/MenuLayout'
import EmotionsCalandar from '../emotionsCalendar/EmotionsCalandar'
import { StateMachineStatuses } from '@shared/model'
import { StatusRenderer } from '@shared/ui'
import { getMonthInterval } from '@shared/lib/date'

function EmotionsPageComponent() {
    const [status, setStatus] = useState(StateMachineStatuses.Loading)
    const [emotions, setEmotions] = useState<IEmotionContainer[]>([])
    const [interval, setInterval] = useState(getMonthInterval(new Date()))

    const handleChangeInterval = useCallback((date: Date) => {
        setInterval(getMonthInterval(date))
    }, [])

    useEffect(() => {
        const fetchData = async () => {
            try {
                setStatus(StateMachineStatuses.Loading)

                const data = await fetchEmotionCategoryContainers(interval)
                if (data && data.data.length > 0) {
                    setEmotions(data.data)
                }
            } catch (error) {
                console.error('Failed to fetch emotions:', error)
                // Fall back to default data
                setStatus(StateMachineStatuses.Error)
            } finally {
                setStatus(StateMachineStatuses.Idle)
            }
        }

        fetchData()
    }, [interval])

    return (
        <MenuLayout>
            <Typography textAlign={'center'} variant="h5">
                Дневник эмоций
            </Typography>
            <EmotionsCalandar
                onMonthChange={handleChangeInterval}
                interval={interval}
            />
            <Box mt={'24px'}>
                <Typography textAlign={'center'} variant="h5">
                    Какие эмоции я <br /> испытывал за неделю
                </Typography>
                <MoodList interval={interval} />
            </Box>
            <Box mt={'24px'}>
                <Typography textAlign={'center'} variant="h5">
                    Задачи и эмоции
                </Typography>

                <StatusRenderer
                    status={status}
                    component={
                        <EmotionsListComponent
                            mt={'24px'}
                            itemFontWeight={700}
                            labelPlaceSide="up"
                            maxItemWidth="86px"
                            itemHeight="259px"
                            emotionsGap="20px"
                            emotions={emotions}
                        />
                    }
                />
            </Box>
        </MenuLayout>
    )
}

export default EmotionsPageComponent

import { useState, useEffect } from 'react'
import { Box, Typography } from '@mui/material'
import MoodList from '../moodList/MoodList'
// import { IMoods } from '@entities/mood/model'
import { EmotionsListComponent } from '@widgets/emotionsList/ui'
import { fetchEmotionContainers } from '@entities/emotionContainer/api'
import { IEmotionContainer } from '@entities/emotionContainer/model'
import MenuLayout from '@shared/ui/menuLayout/MenuLayout'
import EmotionsCalandar from '../emotionsCalendar/EmotionsCalandar'
import { StateMachineStatuses } from '@shared/model'
import { StatusRenderer } from '@shared/ui'

function EmotionsPageComponent() {
    const [status, setStatus] = useState(StateMachineStatuses.Loading)
    const [emotions, setEmotions] = useState<IEmotionContainer[]>([])

    useEffect(() => {
        const fetchData = async () => {
            try {
                setStatus(StateMachineStatuses.Loading)
                const data = await fetchEmotionContainers()
                if (data && data.length > 0) {
                    setEmotions(data)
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
    }, [])

    return (
        <MenuLayout>
            <Typography textAlign={'center'} variant="h5">
                Дневник эмоций
            </Typography>
            <EmotionsCalandar />
            <Box mt={'24px'}>
                <Typography textAlign={'center'} variant="h5">
                    Какие эмоции я <br /> испытывал за неделю
                </Typography>
                <MoodList />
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

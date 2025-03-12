import { useState, useEffect } from 'react'
import { CalendarComponent } from '@features/calendar/ui'
import { Box, Typography, CircularProgress } from '@mui/material'
import MoodList from '../moodList/MoodList'
import { IMoods } from '@entities/mood/model'
import { EmotionsListComponent } from '@widgets/emotionsList/ui'
import { fetchEmotionContainers } from '@entities/emotionContainer/api'
import { IEmotionContainer } from '@entities/emotionContainer/model'
import MenuLayout from '@shared/ui/menuLayout/MenuLayout'

const moods: IMoods = {
    sad: {
        percents: 20,
        color: '#3997CA',
        id: 'normal',
        name: 'Грустное',
    },
    good: {
        percents: 40,
        color: '#FED101',
        id: 'normal',
        name: 'Отличное',
    },
    normal: {
        percents: 50,
        color: '#E98900',
        id: 'normal',
        name: 'Нормальное',
    },
    terrible: {
        percents: 100,
        color: '#9358A0',
        id: 'normal',
        name: 'Ужасное',
    },
}

// Fallback data in case API fails
const fallbackEmotions = [
    {
        id: '1',
        label: 'Работа',
        value: 100,
        colors: ['#FF9600', '#FED101', '#9358A0'],
    },
    {
        id: '2',
        label: 'Дом',
        value: 100,
        colors: ['#FF9600', '#FED101', '#9358A0'],
    },
    {
        id: '3',
        label: 'Спорт',
        value: 100,
        colors: ['#FF9600', '#FED101', '#9358A0'],
    },
]

function EmotionsPageComponent() {
    const [loading, setLoading] = useState(true)
    const [emotions, setEmotions] =
        useState<IEmotionContainer[]>(fallbackEmotions)

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true)
                const data = await fetchEmotionContainers()
                if (data && data.length > 0) {
                    setEmotions(data)
                }
            } catch (error) {
                console.error('Failed to fetch emotions:', error)
                // Fall back to default data
                setEmotions(fallbackEmotions)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [])

    return (
        <MenuLayout>
            <Typography textAlign={'center'} variant="h5">
                Дневник эмоций
            </Typography>
            <CalendarComponent mt={'24px'} disabled />
            <Box mt={'24px'}>
                <Typography textAlign={'center'} variant="h5">
                    Какие эмоции я <br /> испытывал за неделю
                </Typography>
                <MoodList moods={moods} />
            </Box>
            <Box mt={'24px'}>
                <Typography textAlign={'center'} variant="h5">
                    Задачи и эмоции
                </Typography>
                {loading ? (
                    <Box display="flex" justifyContent="center" mt="24px">
                        <CircularProgress />
                    </Box>
                ) : (
                    <EmotionsListComponent
                        mt={'24px'}
                        itemFontWeight={700}
                        labelPlaceSide="up"
                        maxItemWidth="86px"
                        itemHeight="259px"
                        emotionsGap="20px"
                        emotions={emotions}
                    />
                )}
            </Box>
        </MenuLayout>
    )
}

export default EmotionsPageComponent

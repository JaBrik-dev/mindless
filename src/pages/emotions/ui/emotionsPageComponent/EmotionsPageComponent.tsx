import { CalendarComponent } from '@features/calendar/ui'
import { Box, Typography } from '@mui/material'
import MoodList from '../moodList/MoodList'
import { IMoods } from '@entities/mood/model'
import { EmotionsListComponent } from '@widgets/emotionsList/ui'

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

const emotions = [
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
    return (
        <>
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
                <EmotionsListComponent
                    mt={'24px'}
                    itemFontWeight={700}
                    labelPlaceSide="up"
                    maxItemWidth="86px"
                    itemHeight="259px"
                    emotionsGap="20px"
                    emotions={emotions}
                />
            </Box>
        </>
    )
}

export default EmotionsPageComponent

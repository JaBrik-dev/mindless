import { EmotionContainerComponent } from '@features/emotionContainer/ui'
import { Box, BoxProps, Typography } from '@mui/material'

const emotions = [
    {
        day: 'Пн',
        value: 100,
        colors: ['#FF9600', '#FED101', '#9358A0'],
    },
    {
        day: 'Вт',
        value: 100,
        colors: ['#FF9600', '#FED101', '#9358A0'],
    },
    {
        day: 'Ср',
        value: 100,
        colors: ['#FF9600', '#FED101', '#9358A0'],
    },
    {
        day: 'Чт',
        value: 100,
        colors: ['#FF9600', '#FED101', '#9358A0'],
    },
    {
        day: 'Пт',
        value: 0,
        colors: ['#FF9600', '#FED101', '#9358A0'],
    },
    {
        day: 'Сб',
        value: 0,
        colors: [],
    },
    {
        day: 'Вс',
        value: 0,
        colors: [],
    },
]

const emotionsGap = '10'

function EmotionsCalendar({ sx, ...props }: BoxProps) {
    const items = emotions.map(({ day, colors, value }) => {
        return (
            <Box
                key={day}
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    flexDirection: 'column',
                    width: `calc(100%/${emotions.length} - ${emotionsGap}px)`,
                    maxWidth: '44px',
                    height: '144px',
                }}
            >
                <EmotionContainerComponent
                    width={'100%'}
                    height={'100%'}
                    value={value}
                    colors={colors}
                />
                <Typography>{day}</Typography>
            </Box>
        )
    })

    return (
        <Box
            {...props}
            sx={{
                ...sx,
                display: 'flex',
                alignItems: 'center',
                gap: `${emotionsGap}px`,
                justifyContent: 'center',
                width: '100%',
                flexWrap: 'wrap',
            }}
        >
            {items}
        </Box>
    )
}

export default EmotionsCalendar

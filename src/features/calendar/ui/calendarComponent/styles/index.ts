import { alpha, Box, styled } from '@mui/material'

export const CalendarWrapper = styled(Box)({
    width: '500px',
})

export const DaysWrapper = styled(Box)({
    width: '100%',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
})

export const ColoredText = styled('span')(({ theme }) => ({
    backgroundImage: `linear-gradient(60deg, ${alpha('#4397CC', 1)} 6%, ${alpha(
        theme.palette.secondary.light,
        1
    )} 63%)`,
    color: 'transparent',
    backgroundClip: 'text',
}))

import { alpha, /* Box, */ styled } from '@mui/material'

// export const FlexWrapper = styled(Box)({
//     width: '100%',
//     display: 'flex',
//     flexWrap: 'wrap',
//     // gap: '10px',
// })

export const ColoredText = styled('span')(({ theme }) => ({
    backgroundImage: `linear-gradient(60deg, ${alpha('#4397CC', 1)} 6%, ${alpha(
        theme.palette.secondary.light,
        1
    )} 63%)`,
    color: 'transparent',
    backgroundClip: 'text',
}))

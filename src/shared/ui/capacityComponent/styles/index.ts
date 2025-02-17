import { styled, Box } from '@mui/material'

export const VolumeSliderElement = styled(Box)(({ theme }) => ({
    touchAction: 'none',
    position: 'relative',
    outline: 'none',
    backgroundColor: theme.palette.text.disabled,
    overflow: 'hidden',
    borderRadius: '12px',
    cursor: 'pointer',
    '&.disabled': {
        cursor: 'default',
    },
    '&:active': {
        cursor: 'pointer',
    },
}))

export const VolumeTracker = styled(Box)({
    touchAction: 'none',
    position: 'absolute',
    bottom: '0',
    transition: 'height 1s, background-color 1s',
    width: '100%',
    height: '0',
    zIndex: '2',
})

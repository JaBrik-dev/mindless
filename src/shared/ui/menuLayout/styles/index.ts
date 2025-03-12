import { alpha, styled } from '@mui/material'
import { NavLink } from 'react-router'

export const NavigateButton = styled(NavLink)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    boxSizing: 'border-box',
    cursor: 'pointer',
    background: 'transparent',
    border: 'none',
    borderRadius: '12px',
    textTransform: 'initial',
    padding: '10px 0px',
    color: theme.palette.getContrastText(theme.palette.primary.main),
    fontSize: '46px !important',
    minWidth: '78px !important',
    height: '62px',
    '&.active': {
        background: `linear-gradient(60deg, ${alpha('#4397CC', 1)} 6%, ${alpha(
            theme.palette.secondary.light,
            1
        )} 63%)`,
        color: theme.palette.getContrastText(theme.palette.secondary.light),
    },
}))

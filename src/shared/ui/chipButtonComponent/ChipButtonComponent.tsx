import { alpha, Chip, ChipProps, useTheme } from '@mui/material'
import { useMemo } from 'react'

interface IProps extends ChipProps {
    activeColor?: string | null
    isActive?: boolean
}

function ChipComponent({ activeColor, isActive, sx, ...props }: IProps) {
    const theme = useTheme()

    const contrastColor = useMemo(() => {
        if (activeColor) {
            return theme.palette.getContrastText(activeColor)
        }

        return null
    }, [activeColor, theme])

    const gradientColor = useMemo(() => {
        if (activeColor) {
            return `linear-gradient(0deg, ${alpha(activeColor, 1)} 24%, ${alpha(
                activeColor,
                0.5
            )} 100%)`
        }

        return null
    }, [activeColor])

    return (
        <Chip
            {...props}
            variant={isActive ? 'filled' : 'outlined'}
            sx={
                isActive
                    ? {
                          ...sx,
                          '&.MuiChip-root': {
                              background: gradientColor,
                              color: contrastColor,
                          },
                          '& .MuiChip-icon': {
                              color: contrastColor,
                          },
                      }
                    : sx
            }
        />
    )
}

export default ChipComponent

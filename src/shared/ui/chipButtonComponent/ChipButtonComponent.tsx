import { Chip, ChipProps, useTheme } from '@mui/material'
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

    return (
        <Chip
            {...props}
            variant={isActive ? 'filled' : 'outlined'}
            sx={
                isActive
                    ? {
                          ...sx,
                          '&.MuiChip-root': {
                              //   background: `${gradientColor} !important`,
                              background: `${activeColor} !important`,
                              color: `${contrastColor} !important`,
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

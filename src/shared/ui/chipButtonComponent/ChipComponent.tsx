import { Chip, ChipProps /* useTheme */ } from '@mui/material'
// import { useMemo } from 'react'

interface IProps extends ChipProps {
    activeColor?: string | null
    isActive?: boolean
    contrastColor?: string
}

function ChipComponent({
    activeColor,
    isActive,
    contrastColor,
    sx,
    ...props
}: IProps) {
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

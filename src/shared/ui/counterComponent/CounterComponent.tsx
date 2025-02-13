import { Box, IconButton, Typography } from '@mui/material'

import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline'
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline'
import { CounterSizes, ICounterProps } from '@shared/ui/types'

const sizes = {
    [CounterSizes.Medium]: 16,
    [CounterSizes.Large]: 25,
    [CounterSizes.Small]: 8,
}

function CounterComponent({
    count,
    onDecrement,
    onIncrement,
    sx,
    size = CounterSizes.Medium,
    ...props
}: ICounterProps) {
    const fontSize = sizes[size]

    return (
        <Box
            {...props}
            sx={{
                ...sx,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
            }}
        >
            <IconButton
                color="secondary"
                size={size}
                onClick={() => {
                    if (onDecrement) {
                        onDecrement(count)
                    }
                }}
            >
                <RemoveCircleOutlineIcon fontSize="inherit" />
            </IconButton>
            <Typography fontSize={fontSize}>{count}</Typography>
            <IconButton
                color="secondary"
                size={size}
                onClick={() => {
                    if (onIncrement) {
                        onIncrement(count)
                    }
                }}
            >
                <AddCircleOutlineIcon fontSize="inherit" />
            </IconButton>
        </Box>
    )
}

export default CounterComponent

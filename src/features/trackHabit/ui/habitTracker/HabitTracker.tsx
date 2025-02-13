import { Box, IconButton, Typography } from '@mui/material'

import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline'
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline'

interface IProps {
    count: number
    onMinusCount?: (count: number) => void
    onPlusCount?: (count: number) => void
}

function HabitTracker({ count, onMinusCount, onPlusCount }: IProps) {
    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
            }}
        >
            <IconButton
                color="secondary"
                onClick={() => {
                    if (onMinusCount) {
                        onMinusCount(count)
                    }
                }}
            >
                <RemoveCircleOutlineIcon />
            </IconButton>
            <Typography>{count}</Typography>
            <IconButton
                color="secondary"
                onClick={() => {
                    if (onPlusCount) {
                        onPlusCount(count)
                    }
                }}
            >
                <AddCircleOutlineIcon />
            </IconButton>
        </Box>
    )
}

export default HabitTracker

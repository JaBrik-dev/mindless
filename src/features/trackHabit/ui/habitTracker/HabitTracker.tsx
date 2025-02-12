import { Box, IconButton, Typography } from '@mui/material'

import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline'
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline'

import { IHabit } from '@entities/habit/api/types'

interface IProps {
    habit: IHabit
    onMinusCount?: (count: number) => void
    onPlusCount?: (count: number) => void
}

function HabitTracker({ habit, onMinusCount, onPlusCount }: IProps) {
    const { currentCount } = habit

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
                        onMinusCount(currentCount)
                    }
                }}
            >
                <RemoveCircleOutlineIcon />
            </IconButton>
            <Typography>{currentCount}</Typography>
            <IconButton
                color="secondary"
                onClick={() => {
                    if (onPlusCount) {
                        onPlusCount(currentCount)
                    }
                }}
            >
                <AddCircleOutlineIcon />
            </IconButton>
        </Box>
    )
}

export default HabitTracker

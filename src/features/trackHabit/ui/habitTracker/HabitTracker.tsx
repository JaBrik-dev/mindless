// import { getHabitById } from '@entities/habit/model/selectors'
// import { useAppDispatch, useAppSelector } from '@shared/lib/typeGuards/hooks'

import { SxProps, Theme } from '@mui/material'

import { CounterComponent } from '@shared/ui'
import { useState } from 'react'

interface IProps {
    habitId: string
    sx?: SxProps<Theme>
}

function HabitTracker({ sx, habitId }: IProps) {
    const [counter, setCounter] = useState(0)

    const incrementCounter = () => {
        setCounter((count) => count + 1)
    }
    const decrementCounter = () => {
        setCounter((count) => count - 1)
    }

    console.log(habitId)

    return (
        // <Box
        //     sx={{
        //         ...sx,
        //         display: 'flex',
        //         justifyContent: 'space-between',
        //         alignItems: 'center',
        //     }}
        // >
        //     <IconButton
        //         color="secondary"
        //         size={size}
        //         onClick={() => {
        //             if (onMinusCount) {
        //                 onMinusCount(count)
        //             }
        //         }}
        //     >
        //         <RemoveCircleOutlineIcon fontSize="inherit" />
        //     </IconButton>
        //     <Typography fontSize={fontSize}>{count}</Typography>
        //     <IconButton
        //         color="secondary"
        //         size={size}
        //         onClick={() => {
        //             if (onPlusCount) {
        //                 onPlusCount(count)
        //             }
        //         }}
        //     >
        //         <AddCircleOutlineIcon fontSize="inherit" />
        //     </IconButton>
        // </Box>
        <CounterComponent
            onIncrement={incrementCounter}
            onDecrement={decrementCounter}
            count={counter}
            sx={sx}
        />
    )
}

export default HabitTracker

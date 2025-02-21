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
        <CounterComponent
            onIncrement={incrementCounter}
            onDecrement={decrementCounter}
            count={counter}
            sx={sx}
        />
    )
}

export default HabitTracker

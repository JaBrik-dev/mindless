import { Box, BoxProps, Typography } from '@mui/material'
import { CounterComponent } from '@shared/ui'
import { useState } from 'react'

function HabitCounter({ ...props }: BoxProps) {
    const [counter, setCounter] = useState(0)

    const incrementCounter = () => {
        setCounter((count) => count + 1)
    }
    const decrementCounter = () => {
        setCounter((count) => {
            if (count > 0) {
                return count - 1
            }

            return count
        })
    }

    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
            }}
            {...props}
        >
            <Typography variant="h6">
                Количество <br /> введений
            </Typography>
            <Box width={128}>
                <CounterComponent
                    onDecrement={decrementCounter}
                    onIncrement={incrementCounter}
                    count={counter}
                />
            </Box>
        </Box>
    )
}

export default HabitCounter

import { useEffect, useState } from 'react'

import { Box, BoxProps, Typography } from '@mui/material'
import { CounterComponent } from '@shared/ui'

interface IProps extends BoxProps {
    onCountChange?: (count: number) => void
}

function HabitCounter({ onCountChange = () => {}, ...props }: IProps) {
    const [counter, setCounter] = useState(0)

    const incrementCounter = () => {
        setCounter((count) => {
            const newCountNum = count + 1

            return newCountNum
        })
    }
    const decrementCounter = () => {
        setCounter((count) => {
            if (count > 0) {
                const newCountNum = count - 1

                return newCountNum
            }

            return count
        })
    }

    useEffect(() => {
        onCountChange(counter)
    }, [counter, onCountChange])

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

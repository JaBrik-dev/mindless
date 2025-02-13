import { BoxProps } from '@mui/material'
import CounterSizes from './CounterSizes.enum'

interface ICounterProps extends BoxProps {
    count: number
    size?: CounterSizes
    onIncrement?: (count: number) => void
    onDecrement?: (count: number) => void
}

export default ICounterProps

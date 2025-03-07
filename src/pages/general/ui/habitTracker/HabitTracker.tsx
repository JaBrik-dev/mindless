import { changeHabitCount } from '@entities/habit/api/habitsApi'
import { getHabitById } from '@entities/habit/model'
import { SxProps, Theme } from '@mui/material'
import { useAppDispatch, useAppSelector } from '@shared/lib/appHooks'

import { CounterComponent } from '@shared/ui'

interface IProps {
    habitId: string
    sx?: SxProps<Theme>
}

function HabitTracker({ sx, habitId }: IProps) {
    const habit = useAppSelector((state) => getHabitById(state, habitId))

    const dispatch = useAppDispatch()

    const incrementCounter = () => {
        if (!habit) return

        dispatch(changeHabitCount({ habitId, count: habit.currentCount + 1 }))
    }

    const decrementCounter = () => {
        if (!habit) return

        if (habit.currentCount > 0) {
            dispatch(
                changeHabitCount({ habitId, count: habit.currentCount - 1 })
            )
        }
    }

    return (
        <>
            {habit ? (
                <CounterComponent
                    onIncrement={incrementCounter}
                    onDecrement={decrementCounter}
                    count={habit.currentCount}
                    sx={sx}
                />
            ) : null}
        </>
    )
}

export default HabitTracker

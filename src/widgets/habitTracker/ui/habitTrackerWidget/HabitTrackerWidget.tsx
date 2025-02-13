import { HabitProgressComponent } from '@features/habitProgress/ui'
import { HabitTracker } from '@features/trackHabit/ui'

import OpacityIcon from '@mui/icons-material/Opacity'

import { Box } from '@mui/material'

import {
    HABIT_TRACKER_WIDTH,
    HABIT_TRACKER_HEIGHT,
} from '@widgets/habitTracker/model/constants'
import { useState } from 'react'

interface IProps {
    habitId: string
}

const habitObj = {
    id: '1',
    finalCount: 10,
    currentCount: 1,
    percentage: 10,
    color: 'red',
    icon: <OpacityIcon />,
}

function HabitTrackerWidget({ habitId }: IProps) {
    const [habit, setHabit] = useState(habitObj)

    console.log(habitId)

    const onDeleteHabit = (count: number) => {
        setHabit((habit) => ({ ...habit, currentCount: count - 1 }))
    }

    const onAddHabit = (count: number) => {
        setHabit((habit) => ({ ...habit, currentCount: count + 1 }))
    }

    return (
        <Box width={HABIT_TRACKER_WIDTH} height={HABIT_TRACKER_HEIGHT}>
            <HabitProgressComponent
                width={HABIT_TRACKER_WIDTH}
                height={HABIT_TRACKER_HEIGHT}
                habit={habit}
            />
            <HabitTracker
                onPlusCount={onAddHabit}
                onMinusCount={onDeleteHabit}
                count={habit.currentCount}
            />
        </Box>
    )
}

export default HabitTrackerWidget

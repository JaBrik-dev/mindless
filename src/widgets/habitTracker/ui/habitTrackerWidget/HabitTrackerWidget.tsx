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

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
            }}
            width={HABIT_TRACKER_WIDTH}
        >
            <HabitProgressComponent
                width={HABIT_TRACKER_WIDTH}
                height={HABIT_TRACKER_HEIGHT}
                habit={habit}
            />
            <HabitTracker
                sx={{
                    marginTop: '-10px',
                }}
                habitId={habitId}
            />
        </Box>
    )
}

export default HabitTrackerWidget

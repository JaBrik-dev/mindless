import { useState } from 'react'

import HabitProgressComponent from '../habitProgressComponent/HabitProgressComponent'
import HabitTracker from '../habitTracker/HabitTracker'

import OpacityIcon from '@mui/icons-material/Opacity'

import { Box } from '@mui/material'

import {
    HABIT_TRACKER_HEIGHT,
    HABIT_TRACKER_WIDTH,
} from '@pages/generalPage/model'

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

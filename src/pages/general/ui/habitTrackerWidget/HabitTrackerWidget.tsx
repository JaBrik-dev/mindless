import HabitProgressComponent from '../habitProgressComponent/HabitProgressComponent'
import HabitTracker from '../habitTracker/HabitTracker'

import { Box } from '@mui/material'

import { HABIT_TRACKER_HEIGHT, HABIT_TRACKER_WIDTH } from '@pages/general/model'
import { getHabitById } from '@entities/habit/model'
import { useAppSelector } from '@shared/lib/appHooks'

interface IProps {
    habitId: string
}

function HabitTrackerWidget({ habitId }: IProps) {
    const habit = useAppSelector((state) => getHabitById(state, habitId))

    return (
        <>
            {habit ? (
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
            ) : null}
        </>
    )
}

export default HabitTrackerWidget

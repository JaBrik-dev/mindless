import './habitTrackerWidget.scss'

import HabitProgressComponent from '../habitProgressComponent/HabitProgressComponent'
import HabitTracker from '../habitTracker/HabitTracker'

import { Box } from '@mui/material'

import { HABIT_TRACKER_HEIGHT, HABIT_TRACKER_WIDTH } from '@pages/home/model'
import { getHabitById } from '@entities/habit/model'
import { useAppDispatch, useAppSelector } from '@shared/lib/appHooks'
import { useCallback, useEffect, useRef, useState } from 'react'
import { deleteHabit } from '@entities/habit/api'

interface IProps {
    habitId: string
}

const animationDelay = 3

function HabitTrackerWidget({ habitId }: IProps) {
    const habit = useAppSelector((state) => getHabitById(state, habitId))

    const [isDeleting, setIsDeleting] = useState(false)

    const deletingTimeout = useRef<NodeJS.Timeout | null>(null)

    const dispatch = useAppDispatch()

    const handleStartHabitDelete = useCallback(() => {
        setIsDeleting(true)
    }, [])

    const handleCancelHabitDelete = useCallback(() => {
        setIsDeleting(false)
    }, [])

    const handleDeleteHabit = useCallback(() => {
        dispatch(deleteHabit(habitId))
    }, [dispatch, habitId])

    useEffect(() => {
        const deletingTimeoutId = deletingTimeout.current

        if (!isDeleting && deletingTimeoutId) {
            clearTimeout(deletingTimeoutId)
            return
        }

        deletingTimeout.current = setTimeout(() => {
            if (!isDeleting) return

            handleDeleteHabit()
        }, 1000 * animationDelay)
    }, [handleDeleteHabit, isDeleting])

    return (
        <>
            {habit ? (
                <Box
                    onMouseDown={handleStartHabitDelete}
                    onMouseUp={handleCancelHabitDelete}
                    onTouchStart={handleStartHabitDelete}
                    onTouchEnd={handleCancelHabitDelete}
                    className={`habit-tracker`}
                    sx={{
                        animation: isDeleting
                            ? `vanish forwards ${animationDelay}s ease-out 1`
                            : null,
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

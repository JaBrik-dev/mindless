import { useCallback, useEffect, useMemo, useState } from 'react'

import { Box, Button, IconButton, Typography } from '@mui/material'

import EmotionsCalendar from '../emotionsCalendar/EmotionsCalendar'
import HabitTrackerWidget from '../habitTrackerWidget/HabitTrackerWidget'

import CalendarComponent from '@features/calendar/ui/calendarComponent/CalendarComponent'
import { SliderComponent, StatusRenderer } from '@shared/ui'
import { TasksList } from '@widgets/task/ui'
import MenuLayout from '@shared/ui/menuLayout/MenuLayout'

import { getTasksStatus, getThisWeekTasks } from '@entities/task/model'
import { StateMachineStatuses } from '@shared/model'

import { isSameDay } from 'date-fns'

import AddButton from '@assets/icons/add-icon.svg?react'
import RightArrow from '@assets/icons/slider-icons/chevron-right.svg?react'

import { useAppDispatch, useAppSelector } from '@shared/lib/appHooks'

import { getHabits, getHabitsStatus } from '@entities/habit/model'
import { fetchHabits } from '@entities/habit/api'
import { setCompletedTask, fetchTasks } from '@entities/task/api'

import { Link } from 'react-router'
import { resetHours } from '@shared/lib/hours'

function HomePageComponent() {
    const tasks = useAppSelector(getThisWeekTasks)
    const tasksStatus = useAppSelector(getTasksStatus)
    const habits = useAppSelector(getHabits)
    const habitsStatus = useAppSelector(getHabitsStatus)
    const dispatch = useAppDispatch()

    const [currDate, setCurrDate] = useState(new Date())

    useEffect(() => {
        if (habits.length) return

        dispatch(fetchHabits())
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    useEffect(() => {
        if (tasks.length) return

        // const currDate = new Date()
        // const startDate = startOfWeek(currDate)
        // const endDate = endOfWeek(currDate)

        dispatch(fetchTasks())
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const handleDestroy = useCallback((taskId: string, isChecked: boolean) => {
        dispatch(setCompletedTask({ taskId, isChecked }))
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const sliderHabits = habits.map(({ id }) => {
        return <HabitTrackerWidget habitId={id} />
    })

    const handleChangeSelectedDate = (date: Date) => {
        setCurrDate(date)
    }

    const filtredTasksByDate = useMemo(() => {
        console.log(tasks)

        return tasks.filter(({ expire_date, is_checked }) => {
            const expireDate = new Date(expire_date)
            console.log(expireDate, currDate)
            return (
                isSameDay(
                    resetHours(new Date(expire_date)),
                    resetHours(currDate)
                ) && !is_checked
            )
        })
    }, [currDate, tasks])

    return (
        <MenuLayout>
            <Box
                sx={{
                    display: 'flex',
                    width: '100%',
                    justifyContent: 'space-around',
                    alignItems: 'center',
                }}
            >
                <IconButton
                    component={Link}
                    to={'/habit-create'}
                    sx={{
                        fontSize: '36px',
                    }}
                >
                    <AddButton />
                </IconButton>

                {habitsStatus === StateMachineStatuses.Idle &&
                !sliderHabits.length ? (
                    <Typography align="center">
                        Здесь будут отображаться ваши привычки, чтобы создать
                        привычку нажмите на "+"
                    </Typography>
                ) : (
                    <StatusRenderer
                        component={<SliderComponent slides={sliderHabits} />}
                        status={habitsStatus}
                    />
                )}
                <Button
                    variant="contained"
                    sx={{
                        fontSize: '20px !important',
                        minWidth: '36px !important',
                        height: '36px',
                    }}
                    color="secondary"
                    disabled
                >
                    <RightArrow />
                </Button>
            </Box>
            <Button
                sx={{
                    mt: '24px',
                }}
                fullWidth
                component={Link}
                to={'/emotions-tracker'}
                color="secondary"
                variant="contained"
            >
                Какое настроение у тебя сейчас?
            </Button>
            <EmotionsCalendar mt={'24px'} />
            <Button
                component={Link}
                to={'/task-create'}
                sx={{
                    mt: '24px',
                }}
                fullWidth
                color="secondary"
                variant="contained"
            >
                Новая задача
            </Button>
            <Box mt={'24px'}>
                <CalendarComponent
                    withoutBtns
                    startDay={currDate}
                    onDateSelect={handleChangeSelectedDate}
                    width={'100%'}
                    isWeeklyCalendar
                    nobg
                />
            </Box>
            <StatusRenderer
                status={tasksStatus}
                component={
                    <TasksList
                        handleDestroy={handleDestroy}
                        items={filtredTasksByDate}
                        mt={'34px'}
                    />
                }
            />
        </MenuLayout>
    )
}

export default HomePageComponent

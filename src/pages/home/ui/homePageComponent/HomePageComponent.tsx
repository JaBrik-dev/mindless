import { useCallback, useEffect, useMemo, useState } from 'react'

import { Box, Button, IconButton } from '@mui/material'

import EmotionsCalendar from '../emotionsCalendar/EmotionsCalendar'
import HabitTrackerWidget from '../habitTrackerWidget/HabitTrackerWidget'

import CalendarComponent from '@features/calendar/ui/calendarComponent/CalendarComponent'
import { SliderComponent } from '@shared/ui'
import { TasksList } from '@widgets/task/ui'

import { /* ITask */ getThisWeekTasks } from '@entities/task/model'

import AddButton from '@assets/icons/add-icon.svg?react'
import RightArrow from '@assets/icons/slider-icons/chevron-right.svg?react'
// import icon from '@assets/icons/category-icons/briefcase.svg'
import { useAppDispatch, useAppSelector } from '@shared/lib/appHooks'
import { getHabits } from '@entities/habit/model'
import { fetchHabits } from '@entities/habit/api'
import { completeTask, fetchTasks } from '@entities/task/api'
import { isSameDay } from 'date-fns'
import MenuLayout from '@shared/ui/menuLayout/MenuLayout'
import { Link } from 'react-router'

// const data: ITask[] = [
//     {
//         id: '1',
//         date: `${new Date()}`,
//         title: 'Сдать проект',
//         subtitle: 'Написать реферат',
//         isFavorite: true,
//         category: {
//             id: '1',
//             name: 'work',
//             color: '#FF8696',
//             icon: icon,
//         },
//     },
//     {
//         id: '2',
//         date: `${new Date()}`,
//         title: 'Сдать проект',
//         subtitle: 'Написать реферат',
//         isFavorite: true,
//         category: {
//             id: '1',
//             name: 'work',
//             color: '#FF8696',
//             icon: icon,
//         },
//     },
// ]

function HomePageComponent() {
    const tasks = useAppSelector(getThisWeekTasks)
    const habits = useAppSelector(getHabits)
    const dispatch = useAppDispatch()

    const [currDate, setCurrDate] = useState(new Date())

    useEffect(() => {
        if (habits.length) return

        dispatch(fetchHabits())
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    useEffect(() => {
        if (tasks.length) return

        dispatch(fetchTasks())
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const handleDestroy = useCallback((taskId: string) => {
        dispatch(completeTask(taskId))
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const sliderHabits = habits.map(({ id }) => {
        return <HabitTrackerWidget habitId={id} />
    })

    const handleChangeSelectedDate = (date: Date) => {
        setCurrDate(date)
    }

    const filtredTasksByDate = useMemo(() => {
        return tasks.filter(({ date }) => isSameDay(date, currDate))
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
                <SliderComponent slides={sliderHabits} />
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
            <TasksList
                handleDestroy={handleDestroy}
                items={filtredTasksByDate}
                mt={'34px'}
            />
        </MenuLayout>
    )
}

export default HomePageComponent

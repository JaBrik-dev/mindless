import { useCallback, useState } from 'react'

import { Box, Button, IconButton } from '@mui/material'

import EmotionsCalendar from '../emotionsCalendar/EmotionsCalendar'
import HabitTrackerWidget from '../habitTrackerWidget/HabitTrackerWidget'

import CalendarComponent from '@features/calendar/ui/calendarComponent/CalendarComponent'
import { SliderComponent } from '@shared/ui'
import { TasksList } from '@widgets/task/ui'

import { ITask } from '@entities/task/model'

import AddButton from '@assets/icons/add-icon.svg?react'
import RightArrow from '@assets/icons/slider-icons/chevron-right.svg?react'
import Icon from '@assets/icons/category-icons/briefcase.svg?react'

const data: ITask[] = [
    {
        id: '1',
        date: new Date(),
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '1',
            name: 'work',
            color: '#FF8696',
            icon: <Icon />,
        },
    },
    {
        id: '2',
        date: new Date(),
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '1',
            name: 'work',
            color: '#FF8696',
            icon: <Icon />,
        },
    },
]

function GeneralPageComponent() {
    const [tasks, setTasks] = useState(data)

    const handleDestroy = useCallback((taskId: string) => {
        setTasks((tasks) => tasks.filter(({ id }) => id !== taskId))
    }, [])

    return (
        <>
            <Box
                sx={{
                    display: 'flex',
                    width: '100%',
                    justifyContent: 'space-around',
                    alignItems: 'center',
                }}
            >
                <IconButton
                    sx={{
                        fontSize: '36px',
                    }}
                >
                    <AddButton />
                </IconButton>
                <SliderComponent
                    slides={[
                        <HabitTrackerWidget habitId="1" />,
                        <HabitTrackerWidget habitId="1" />,
                        <HabitTrackerWidget habitId="1" />,
                        <HabitTrackerWidget habitId="1" />,
                    ]}
                />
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
                color="secondary"
                variant="contained"
            >
                Какое настроение у тебя сейчас?
            </Button>
            <EmotionsCalendar mt={'24px'} />
            <Button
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
                <CalendarComponent width={'100%'} isWeeklyCalendar nobg />
            </Box>
            <TasksList
                handleDestroy={handleDestroy}
                items={tasks}
                mt={'34px'}
            />
        </>
    )
}

export default GeneralPageComponent

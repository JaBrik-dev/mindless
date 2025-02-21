import { Typography } from '@mui/material'
import CategoriesList from '../categoriesList/CategoriesList'
import TasksList from '../tasksList/TasksList'
import {
    isThisWeek,
    isToday,
    isTomorrow,
    startOfToday,
    startOfTomorrow,
    startOfWeek,
} from 'date-fns'
import Icon from '@assets/icons/category-icons/briefcase.svg?react'
import { ITask } from '@entities/task/model'
import { useState } from 'react'

const data: ITask[] = [
    {
        id: '1',
        date: startOfTomorrow(),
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
        id: '9',
        date: startOfTomorrow(),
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
        date: startOfToday(),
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
        id: '3',
        date: startOfWeek(new Date()),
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
        id: '4',
        date: new Date('2025-03-19T00:00:00'),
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

function TasksPageComponent() {
    const [tasks, setTasks] = useState(data)

    const handleDestroy = (taskId: string) => {
        setTasks((tasks) =>
            tasks.filter(({ id }) => {
                console.log(id === taskId)

                return id !== taskId
            })
        )
    }

    const todayItems = tasks.filter(({ date }) => isToday(date))
    const tomorrowItems = tasks.filter(({ date }) => isTomorrow(date))
    const weekItems = tasks.filter(
        ({ date }) => isThisWeek(date) && !isTomorrow(date) && !isToday(date)
    )
    const otherItems = tasks.filter(({ date }) => !isThisWeek(date))

    return (
        <>
            <Typography
                textAlign={'center'}
                letterSpacing={0}
                fontWeight={700}
                variant="h5"
            >
                Дневник задач
            </Typography>
            <CategoriesList
                mt={'24px'}
                onSelectCategory={(categoryId) => console.log(categoryId)}
            />
            <TasksList
                handleDestroy={handleDestroy}
                mt={'24px'}
                items={todayItems}
                label="Сегодня"
            />

            <TasksList
                handleDestroy={handleDestroy}
                mt={'24px'}
                items={tomorrowItems}
                label="Завтра"
            />
            <TasksList
                handleDestroy={handleDestroy}
                mt={'24px'}
                items={weekItems}
                label="На неделе"
            />
            <TasksList
                handleDestroy={handleDestroy}
                mt={'24px'}
                items={otherItems}
                label="Позже"
            />
        </>
    )
}

export default TasksPageComponent

import { useCallback, useMemo, useState } from 'react'

import { tasksCategories } from '@pages/tasks/config'

import { Typography } from '@mui/material'

import CategoriesList from '../categoriesList/CategoriesList'

import { startOfToday, startOfTomorrow, startOfWeek } from 'date-fns'

import { ITask } from '@entities/task/model'
import { TasksList } from '@widgets/task/ui'

import Icon from '@assets/icons/category-icons/briefcase.svg?react'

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
        id: '10',
        date: startOfTomorrow(),
        title: 'Сдать проект завтра',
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

    const handleDestroy = useCallback((taskId: string) => {
        setTasks((tasks) =>
            tasks.filter(({ id }) => {
                console.log(id === taskId)

                return id !== taskId
            })
        )
    }, [])

    const items = useMemo(() => {
        return tasksCategories.map(({ name, filter, id }) => {
            const items = tasks.filter(({ date }) => filter(date))

            return (
                <TasksList
                    handleDestroy={handleDestroy}
                    mt={'24px'}
                    key={id}
                    items={items}
                    label={name}
                />
            )
        })
    }, [handleDestroy, tasks])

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
            {items}
        </>
    )
}

export default TasksPageComponent

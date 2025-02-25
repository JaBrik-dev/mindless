import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { ITask } from '@entities/task/model'

import { tasksCategories } from '@pages/tasks/config'

import { Typography } from '@mui/material'
import CategoriesList from '../categoriesList/CategoriesList'
import { TasksList } from '@widgets/task/ui'

// import { startOfToday, startOfTomorrow, startOfWeek } from 'date-fns'

import icon from '@assets/icons/category-icons/briefcase.svg'
import getTaskCategoryLabelByDate from '@pages/tasks/lib/tasks/getTaskCategoryByDate'
import { StateMachineStatuses } from '@shared/model'

const data: ITask[] = [
    {
        id: '1',
        date: '2025-02-24T09:42:36.266895',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '3',
            name: 'work',
            color: '#FF8696',
            icon: icon,
        },
    },
    {
        id: '2',
        date: '2025-02-26T09:42:36.266930',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '1',
            name: 'personal',
            color: '#96FF86',
            icon: icon,
        },
    },
    {
        id: '3',
        date: '2025-02-19T09:42:36.266940',
        title: 'Закончить задачу',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '2',
            name: 'personal',
            color: '#8696FF',
            icon: icon,
        },
    },
    {
        id: '4',
        date: '2025-03-07T09:42:36.266949',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '3',
            name: 'study',
            color: '#8696FF',
            icon: icon,
        },
    },
    {
        id: '5',
        date: '2025-02-22T09:42:36.266960',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '1',
            name: 'work',
            color: '#FF8696',
            icon: icon,
        },
    },
    {
        id: '6',
        date: '2025-02-23T09:42:36.266966',
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: false,
        category: {
            id: '2',
            name: 'personal',
            color: '#8696FF',
            icon: icon,
        },
    },
    {
        id: '7',
        date: '2025-02-16T09:42:36.266972',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '3',
            name: 'work',
            color: '#8696FF',
            icon: icon,
        },
    },
    {
        id: '8',
        date: '2025-02-22T09:42:36.266980',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: false,
        category: {
            id: '1',
            name: 'personal',
            color: '#8696FF',
            icon: icon,
        },
    },
    {
        id: '9',
        date: '2025-02-24T09:42:36.266988',
        title: 'Закончить задачу',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '1',
            name: 'personal',
            color: '#8696FF',
            icon: icon,
        },
    },
    {
        id: '10',
        date: '2025-02-20T09:42:36.266995',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '2',
            name: 'personal',
            color: '#8696FF',
            icon: icon,
        },
    },
    {
        id: '11',
        date: '2025-03-03T09:42:36.267001',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '1',
            name: 'study',
            color: '#8696FF',
            icon: icon,
        },
    },
    {
        id: '12',
        date: '2025-03-01T09:42:36.267007',
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '1',
            name: 'study',
            color: '#96FF86',
            icon: icon,
        },
    },
    {
        id: '13',
        date: '2025-02-19T09:42:36.267012',
        title: 'Закончить задачу',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '3',
            name: 'personal',
            color: '#96FF86',
            icon: icon,
        },
    },
    {
        id: '14',
        date: '2025-02-25T09:42:36.267018',
        title: 'Сдать проект',
        subtitle: 'Подготовить отчет',
        isFavorite: true,
        category: {
            id: '2',
            name: 'work',
            color: '#96FF86',
            icon: icon,
        },
    },
    {
        id: '15',
        date: '2025-02-16T09:42:36.267023',
        title: 'Закончить задачу',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '2',
            name: 'personal',
            color: '#FF8696',
            icon: icon,
        },
    },
]

interface ITasks {
    [key: string]: {
        [key: string]: {
            [key: string]: ITask
        }
    }
}

const categoriesData = [
    {
        id: 'all',
    },
    {
        id: '1',
        name: 'Работа',
        color: '#88A4C9',
    },
    {
        id: '2',
        name: 'Дом',
        color: '#88A4C9',
    },
    {
        id: '3',
        name: 'Здоровье',
        color: '#88A4C9',
    },
]

function TasksPageComponent() {
    const oldTasks = useRef<ITasks>({})

    const [tasks, setTasks] = useState<ITasks>({})
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [status, setStatus] = useState<StateMachineStatuses>(
        StateMachineStatuses.Loading
    )

    const handleDestroy = useCallback((taskId: string) => {
        setTasks((tasks) => {
            const newTasks: ITasks = JSON.parse(JSON.stringify(tasks))

            Object.keys(newTasks).forEach((category) => {
                Object.keys(newTasks[category]).forEach((timeName) => {
                    delete newTasks[category][timeName][taskId]
                    delete oldTasks.current[category][timeName][taskId]
                })
            })

            return newTasks
        })
    }, [])

    const handleFilterTasksByCategory = useCallback((categoryId?: string) => {
        setSelectedCategory(categoryId ?? 'all')
    }, [])

    useEffect(() => {
        setStatus(StateMachineStatuses.Loading)

        const categories: ITasks = {}

        data.forEach(({ date, id, ...task }) => {
            const categoryLabel = getTaskCategoryLabelByDate(new Date(date))

            categoriesData.forEach(({ id }) => {
                if (!categories[id]) {
                    categories[id] = {}
                }

                if (categories[id] && !categories[id][categoryLabel]) {
                    categories[id][categoryLabel] = {}
                }
            })

            if (
                categories[task.category.id] &&
                categories['all'] &&
                categories['all'][categoryLabel] &&
                categories[task.category.id][categoryLabel]
            ) {
                categories[task.category.id][categoryLabel][id] = {
                    ...task,
                    id,
                    date,
                }
                categories['all'][categoryLabel][id] = { ...task, id, date }
            }
        })

        setTasks(categories)
        oldTasks.current = categories

        setStatus(StateMachineStatuses.Idle)
    }, [])

    const items = useMemo(() => {
        if (status !== StateMachineStatuses.Idle) return null

        return tasksCategories.map(({ name, id }) => {
            return (
                <TasksList
                    handleDestroy={handleDestroy}
                    mt={'24px'}
                    key={id}
                    items={
                        tasks[selectedCategory][name]
                            ? Object.values(tasks[selectedCategory][name])
                            : []
                    }
                    label={name}
                />
            )
        })
    }, [status, handleDestroy, tasks, selectedCategory])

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
                onSelectCategory={handleFilterTasksByCategory}
            />
            {items}
        </>
    )
}

export default TasksPageComponent

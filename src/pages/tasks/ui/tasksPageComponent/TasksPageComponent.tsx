import { useCallback, useEffect, useMemo, useState } from 'react'

import { getTasks, ITask, setTasksStatus } from '@entities/task/model'

import { tasksCategories } from '@pages/tasks/config'

import { Typography } from '@mui/material'
import { TasksList } from '@widgets/task/ui'

// import { startOfToday, startOfTomorrow, startOfWeek } from 'date-fns'

import getTaskCategoryLabelByDate from '@pages/tasks/lib/tasks/getTaskCategoryByDate'
import { StateMachineStatuses } from '@shared/model'
import { CategoriesListComponent } from '@widgets/categoriesList/ui'
import { useAppDispatch, useAppSelector } from '@shared/lib/appHooks'
import { completeTask, fetchTasks } from '@entities/task/api'
import { getStatus } from '@entities/task/model/selectors'
import { getAllTaskCategories } from '@entities/taskCategory/model/selectors'
import { fetchTaskCategories } from '@entities/taskCategory/api'
import { ITaskCategory } from '@entities/taskCategory/model'
import MenuLayout from '@shared/ui/menuLayout/MenuLayout'

interface ITasks {
    [key: string]: {
        [key: string]: {
            [key: string]: ITask
        }
    }
}

// const categoriesData = [
//     {
//         id: 'all',
//     },
//     {
//         id: '1',
//         name: 'Работа',
//         color: '#88A4C9',
//     },
//     {
//         id: '2',
//         name: 'Дом',
//         color: '#88A4C9',
//     },
//     {
//         id: '3',
//         name: 'Здоровье',
//         color: '#88A4C9',
//     },
// ]

type TaskPageCategory = Partial<ITaskCategory>

function TasksPageComponent() {
    // const oldTasks = useRef<ITasks>({})
    const dataTasks = useAppSelector(getTasks)
    const status = useAppSelector(getStatus)
    const dataCategories = useAppSelector(getAllTaskCategories)

    const dispatch = useAppDispatch()

    const [tasks, setTasks] = useState<ITasks | null>(null)
    const [taskCategories, setTaskCategories] = useState<TaskPageCategory[]>([])
    const [selectedCategory, setSelectedCategory] = useState('all')

    const handleDestroy = useCallback(
        (taskId: string) => {
            setTasks((tasks) => {
                const newTasks: ITasks = JSON.parse(JSON.stringify(tasks))

                Object.keys(newTasks).forEach((category) => {
                    Object.keys(newTasks[category]).forEach((timeName) => {
                        delete newTasks[category][timeName][taskId]
                        dispatch(completeTask(taskId))
                    })
                })

                return newTasks
            })
        },
        [dispatch]
    )

    const handleFilterTasksByCategory = useCallback((categoryId?: string) => {
        setSelectedCategory(categoryId ?? 'all')
    }, [])

    const setStatus = useCallback(
        (status: StateMachineStatuses) => {
            dispatch(setTasksStatus(status))
        },
        [dispatch]
    )

    useEffect(() => {
        if (!dataTasks.length) {
            dispatch(fetchTasks())
        }

        if (!dataCategories.length) {
            dispatch(fetchTaskCategories())
        }
    }, [dataCategories.length, dataTasks, dispatch])

    useEffect(() => {
        if (!dataCategories.length) return

        const newCategories: TaskPageCategory[] = [...dataCategories]

        newCategories.push({
            id: 'all',
        })

        setTaskCategories(newCategories)
    }, [dataCategories])

    useEffect(() => {
        if (tasks || !dataTasks.length || !taskCategories.length) return

        setStatus(StateMachineStatuses.Loading)

        const categories: ITasks = {}

        dataTasks.forEach(({ date, id, ...task }) => {
            const categoryLabel = getTaskCategoryLabelByDate(new Date(date))

            taskCategories.forEach(({ id }) => {
                if (!id) return

                if (!categories[id]) {
                    categories[id] = {}
                }

                if (!categoryLabel.length || !categories[id]) return

                if (!categories[id][categoryLabel]) {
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

        setStatus(StateMachineStatuses.Idle)
    }, [dataCategories, dataTasks, setStatus, taskCategories, tasks])

    const items = useMemo(() => {
        if (status !== StateMachineStatuses.Idle || !tasks) return null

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
        <MenuLayout>
            <Typography textAlign={'center'} variant="h5">
                Дневник задач
            </Typography>
            <CategoriesListComponent
                mt={'24px'}
                onSelectCategory={handleFilterTasksByCategory}
            />
            {items}
        </MenuLayout>
    )
}

export default TasksPageComponent

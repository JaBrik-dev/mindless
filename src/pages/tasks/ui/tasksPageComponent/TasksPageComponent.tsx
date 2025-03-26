import { useCallback, useEffect, useMemo, useState } from 'react'

import { getTasks, ITask, setTasksStatus } from '@entities/task/model'

import { tasksCategories } from '@pages/tasks/config'

import { Typography } from '@mui/material'
import { TasksList } from '@widgets/task/ui'

import { StateMachineStatuses } from '@shared/model'
import { CategoriesListComponent } from '@widgets/categoriesList/ui'
import { useAppDispatch, useAppSelector } from '@shared/lib/appHooks'
import { setCompletedTask, fetchTasks } from '@entities/task/api'
import { getTasksStatus } from '@entities/task/model/selectors'
import { getAllTaskCategories } from '@entities/taskCategory/model/selectors'
import { fetchTaskCategories } from '@entities/taskCategory/api'
import { ITaskCategory } from '@entities/taskCategory/model'
import MenuLayout from '@shared/ui/menuLayout/MenuLayout'
import formatTasks from '@pages/tasks/lib/tasks/formatTasks'
import toggleTaskComplete from '@pages/tasks/lib/tasks/toggleTaskComplete'

interface ITasks {
    [categoryID: string]: {
        [label: string]: {
            [taskID: string]: ITask
        }
    }
}

type TaskPageCategory = Partial<ITaskCategory>

function TasksPageComponent() {
    const dataTasks = useAppSelector(getTasks)
    const status = useAppSelector(getTasksStatus)
    const dataCategories = useAppSelector(getAllTaskCategories)

    const dispatch = useAppDispatch()

    const [tasks, setTasks] = useState<ITasks | null>(null)
    const [taskCategories, setTaskCategories] = useState<TaskPageCategory[]>([])
    const [selectedCategory, setSelectedCategory] = useState('all')

    const handleDestroy = useCallback(
        (taskId: string, isChecked: boolean) => {
            setTasks((tasks) => {
                const newTasks: ITasks | null = structuredClone(tasks)

                if (!newTasks) return tasks

                toggleTaskComplete(newTasks, taskId)

                dispatch(setCompletedTask({ taskId, isChecked }))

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
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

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

        const formatedTasks = formatTasks(dataTasks, taskCategories)

        setTasks(formatedTasks)

        setStatus(StateMachineStatuses.Idle)
    }, [dataCategories, dataTasks, setStatus, taskCategories, tasks])

    const items = useMemo(() => {
        if (status !== StateMachineStatuses.Idle || !tasks) return null

        return tasksCategories.map(({ name, id }) => {
            let items: ITask[] = []

            if (tasks[selectedCategory][name]) {
                items = Object.values(tasks[selectedCategory][name])
            }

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
    }, [status, tasks, selectedCategory, handleDestroy])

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

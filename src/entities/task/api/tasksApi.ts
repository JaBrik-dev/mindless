import { createAsyncThunk } from '@reduxjs/toolkit'

import { baseApiInstance } from '@shared/api'
import { tasksPath } from '../config'

import { addDays, addMonths, startOfToday, startOfWeek } from 'date-fns'

import icon from '@assets/icons/category-icons/briefcase.svg'

import { CreateTask, ITask } from '../model'
import { IDateInterval, IResponse } from '@shared/model'
// import { resetHours } from '@shared/lib/hours'

const api = baseApiInstance

export const fetchTasks = createAsyncThunk(
    'tasks/fetchTasks',
    async (interval?: IDateInterval) => {
        const inter = interval
            ? `?start=${(
                  interval?.startDate ?? new Date()
              ).toISOString()}&end=${(
                  interval?.endDate ?? new Date()
              ).toISOString()}`
            : ''

        // if (interval) {
        //     const start = interval?.startDate ?? new Date()
        //     const end = interval?.startDate ?? new Date()

        //     const response = await api.get<IResponse<ITask[]>>(
        //         `${tasksPath}?end=${start.toISOString()}&start=${end.toISOString()}`
        //     )

        //     return response.data
        // }

        const response = await api.get<IResponse<ITask[]>>(tasksPath + inter)

        return response.data

        // const tasks: ITask[] = [
        //     {
        //         id: '1',
        //         expire_date: startOfToday().toISOString(),
        //         title: 'Закончить задачу',
        //         description: 'Подготовить отчет',
        //         is_favorite: true,
        //         category: {
        //             id: '3',
        //             title: 'work',
        //             color: '#FF8696',
        //             icon: icon,
        //         },
        //         is_checked: false,
        //     },
        //     {
        //         id: '2',
        //         expire_date: startOfWeek(new Date()).toISOString(),
        //         title: 'Сдать проект',
        //         description: 'Подготовить отчет',
        //         is_favorite: true,
        //         category: {
        //             id: '1',
        //             title: 'personal',
        //             color: '#96FF86',
        //             icon: icon,
        //         },
        //         is_checked: false,
        //     },
        //     {
        //         id: '3',
        //         expire_date: addMonths(new Date(), 1).toISOString(),
        //         title: 'Закончить задачу',
        //         description: 'Написать реферат',
        //         is_favorite: true,
        //         category: {
        //             id: '2',
        //             title: 'personal',
        //             color: '#8696FF',
        //             icon: icon,
        //         },
        //         is_checked: true,
        //     },
        //     {
        //         id: '4',
        //         expire_date: addDays(new Date(), 1).toISOString(),
        //         title: 'Закончить задачу',
        //         description: 'Написать реферат',
        //         is_favorite: true,
        //         category: {
        //             id: '2',
        //             title: 'personal',
        //             color: '#8696FF',
        //             icon: icon,
        //         },
        //         is_checked: false,
        //     },
        // ]

        // return tasks
    }
)

export const setFavoriteTask = createAsyncThunk(
    'tasks/toggleFavoriteTask',
    async (data: { taskId: string; isFavorite: boolean }) => {
        const { taskId, isFavorite } = data

        // const response = await api.patch<ITask>(`${tasksPath}?id=${taskId}&favorite=${isFavorite}`)
        // return response.data

        // const { taskId, isChecked } = data

        const response = await api.patch<IResponse<ITask>>(
            `${tasksPath}?id=${taskId}&favorite=${isFavorite}`
        )

        // Mock implementation - just return the id that was deleted
        return response.data

        // Mock implementation
        // return { id: taskId, isFavorite }
    }
)

export const createTask = createAsyncThunk(
    'tasks/createTask',
    async (task: CreateTask) => {
        const [hours, minutes] = task.time.split(':')

        const dateTime = new Date(task.expire_date)

        dateTime.setHours(+hours, +minutes, 0, 0)

        const data: Partial<CreateTask> = {
            ...task,
            expire_date: dateTime.toISOString(),
        }
        delete data.time

        const response = await api.post<IResponse<ITask>>(`${tasksPath}`, data)
        return response.data

        // // Mock implementation
        // const newTask: ITask = {
        //     title: task.title,
        //     description: task.subtitle,
        //     expire_date: dateTime.toISOString(),
        //     is_favorite: false,
        //     is_checked: false,
        //     category: {
        //         id: '1',
        //         title: 'personal',
        //         color: '#96FF86',
        //         icon,
        //     },
        //     id: Math.random().toString(36).substring(2, 9),
        // }

        // return newTask
    }
)

export const deleteTask = createAsyncThunk(
    'tasks/deleteTask',
    async (taskId: string) => {
        // await api.delete(`${tasksPath}/${taskId}`)

        // Mock implementation - just return the id that was deleted
        return taskId
    }
)

export const setCompletedTask = createAsyncThunk(
    'tasks/completeTask',
    async (data: { taskId: string; isChecked: boolean }) => {
        const { taskId, isChecked } = data

        await api.patch<IResponse<ITask>>(
            `${tasksPath}?id=${taskId}&realized=${isChecked}`
        )

        // Mock implementation - just return the id that was deleted
        return data
    }
)

export const updateTask = createAsyncThunk(
    'tasks/updateTask',
    async (task: ITask) => {
        // const response = await api.put<ITask>(`${tasksPath}/${task.id}`, task)
        // return response.data

        // Mock implementation
        return task
    }
)

export const fetchCompletedTasks = async () => {
    const tasks: ITask[] = [
        {
            id: '25',
            expire_date: startOfToday().toISOString(),
            title: 'Закончить задачу',
            description: 'Подготовить отчет',
            is_favorite: true,
            is_checked: true,
            base_category: {
                id: '3',
                title: 'work',
                color: '#FF8696',
                icon: icon,
            },
        },
    ]

    return tasks
}

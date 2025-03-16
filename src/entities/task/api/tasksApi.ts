import { createAsyncThunk } from '@reduxjs/toolkit'

// import { baseApiInstance } from '@shared/api'
// import { tasksPath } from '../config'

import icon from '@assets/icons/category-icons/briefcase.svg'

import { ITask } from '../model'
import { addDays, addMonths, startOfToday, startOfWeek } from 'date-fns'

// const api = baseApiInstance

export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async () => {
    // const response = await api.get<ITask[]>(`${tasksPath}`)
    // return response.data

    const tasks: ITask[] = [
        {
            id: '1',
            date: startOfToday().toISOString(),
            title: 'Закончить задачу',
            subtitle: 'Подготовить отчет',
            isFavorite: true,
            category: {
                id: '3',
                name: 'work',
                color: '#FF8696',
                icon: icon,
            },
            isChecked: false,
        },
        {
            id: '2',
            date: startOfWeek(new Date()).toISOString(),
            title: 'Сдать проект',
            subtitle: 'Подготовить отчет',
            isFavorite: true,
            category: {
                id: '1',
                name: 'personal',
                color: '#96FF86',
                icon: icon,
            },
            isChecked: false,
        },
        {
            id: '3',
            date: addMonths(new Date(), 1).toISOString(),
            title: 'Закончить задачу',
            subtitle: 'Написать реферат',
            isFavorite: true,
            category: {
                id: '2',
                name: 'personal',
                color: '#8696FF',
                icon: icon,
            },
            isChecked: true,
        },
        {
            id: '4',
            date: addDays(new Date(), 1).toISOString(),
            title: 'Закончить задачу',
            subtitle: 'Написать реферат',
            isFavorite: true,
            category: {
                id: '2',
                name: 'personal',
                color: '#8696FF',
                icon: icon,
            },
            isChecked: false,
        },
    ]

    return tasks
})

export const toggleFavoriteTask = createAsyncThunk(
    'tasks/toggleFavoriteTask',
    async (taskId: string) => {
        // const response = await api.patch<ITask>(`${tasksPath}/${taskId}/favorite`)
        // return response.data

        // Mock implementation
        return { id: taskId, isFavorite: true }
    }
)

export const createTask = createAsyncThunk(
    'tasks/createTask',
    async (task: {
        title: string
        subtitle: string
        date: string
        time: string
        categoryId: string
    }) => {
        const [hours, minutes, secs] = task.time.split(':')

        const dateTime = new Date(task.date)

        dateTime.setHours(+hours, +minutes, +secs)

        // const response = await api.post<ITask>(`${tasksPath}`, task)
        // return response.data

        // Mock implementation
        const newTask: ITask = {
            title: task.title,
            subtitle: task.subtitle,
            date: dateTime.toISOString(),
            isFavorite: false,
            isChecked: false,
            category: {
                id: '1',
                name: 'personal',
                color: '#96FF86',
                icon,
            },
            id: Math.random().toString(36).substring(2, 9),
        }

        return newTask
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

export const completeTask = createAsyncThunk(
    'tasks/completeTask',
    async (taskId: string) => {
        // await api.delete(`${tasksPath}/${taskId}`)

        // Mock implementation - just return the id that was deleted
        return taskId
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
            date: startOfToday().toISOString(),
            title: 'Закончить задачу',
            subtitle: 'Подготовить отчет',
            isFavorite: true,
            isChecked: true,
            category: {
                id: '3',
                name: 'work',
                color: '#FF8696',
                icon: icon,
            },
        },
    ]

    return tasks
}

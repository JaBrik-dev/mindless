import { createAsyncThunk } from '@reduxjs/toolkit'

// import { baseApiInstance } from '@shared/api'
// import { tasksPath } from '../config'

import icon from '@assets/icons/category-icons/briefcase.svg'

import { ITask } from '../model'

// const api = baseApiInstance

export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async () => {
    // const response = await api.get<ITask[]>(`${tasksPath}`)
    // return response.data

    const tasks: ITask[] = [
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
    async (task: Omit<ITask, 'id'>) => {
        // const response = await api.post<ITask>(`${tasksPath}`, task)
        // return response.data

        // Mock implementation
        return {
            ...task,
            id: Math.random().toString(36).substring(2, 9),
        } as ITask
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

export const updateTask = createAsyncThunk(
    'tasks/updateTask',
    async (task: ITask) => {
        // const response = await api.put<ITask>(`${tasksPath}/${task.id}`, task)
        // return response.data

        // Mock implementation
        return task
    }
)
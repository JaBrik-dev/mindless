import { createAsyncThunk } from '@reduxjs/toolkit'
import { baseApiInstance } from '@shared/api'
import { tasksPath } from '../config'
import { ITaskCategory } from '../model'
import icon from '@assets/icons/category-icons/briefcase.svg'

const api = baseApiInstance

export const fetchTaskCategories = createAsyncThunk(
    'taskCategories/fetchTaskCategories', 
    async () => {
        // const response = await api.get<ITaskCategory[]>(`${tasksPath}/categories`)
        // return response.data
        
        // Mock implementation
        const taskCategories: ITaskCategory[] = [
            {
                id: '1',
                name: 'personal',
                color: '#96FF86',
                icon,
            },
            {
                id: '2',
                name: 'study',
                color: '#8696FF',
                icon,
            },
            {
                id: '3',
                name: 'work',
                color: '#FF8696',
                icon,
            },
        ]

        return taskCategories
    }
)

export const createTaskCategory = createAsyncThunk(
    'taskCategories/createTaskCategory',
    async (category: Omit<ITaskCategory, 'id'>) => {
        // const response = await api.post<ITaskCategory>(`${tasksPath}/categories`, category)
        // return response.data
        
        // Mock implementation
        return {
            ...category,
            id: Math.random().toString(36).substring(2, 9),
        } as ITaskCategory
    }
)

export const updateTaskCategory = createAsyncThunk(
    'taskCategories/updateTaskCategory',
    async (category: ITaskCategory) => {
        // const response = await api.put<ITaskCategory>(`${tasksPath}/categories/${category.id}`, category)
        // return response.data
        
        // Mock implementation
        return category
    }
)

export const deleteTaskCategory = createAsyncThunk(
    'taskCategories/deleteTaskCategory',
    async (categoryId: string) => {
        // await api.delete(`${tasksPath}/categories/${categoryId}`)
        
        // Mock implementation
        return categoryId
    }
)
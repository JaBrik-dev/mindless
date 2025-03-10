import { createAsyncThunk } from '@reduxjs/toolkit'
import { baseApiInstance } from '@shared/api'
import { emotionsPath } from '../config'
import { IEmotion } from '../model'

const api = baseApiInstance

export const fetchEmotions = createAsyncThunk(
    'emotions/fetchEmotions',
    async () => {
        // const response = await api.get<IEmotion[]>(`${emotionsPath}`)
        // return response.data

        // Mock implementation
        const emotions: IEmotion[] = [
            { id: '1', label: 'Спокойствие' },
            { id: '2', label: 'Радость' },
            { id: '3', label: 'Грусть' },
            { id: '4', label: 'Усталость' },
            { id: '5', label: 'Злость' },
            { id: '6', label: 'Страх' },
            { id: '7', label: 'Надежда' },
            { id: '8', label: 'Воодушевление' },
        ]

        return emotions
    }
)

export const createEmotion = createAsyncThunk(
    'emotions/createEmotion',
    async (emotion: Omit<IEmotion, 'id'>) => {
        // const response = await api.post<IEmotion>(`${emotionsPath}`, emotion)
        // return response.data

        // Mock implementation
        return {
            ...emotion,
            id: Math.random().toString(36).substring(2, 9),
        } as IEmotion
    }
)

export const updateEmotion = createAsyncThunk(
    'emotions/updateEmotion',
    async (emotion: IEmotion) => {
        // const response = await api.put<IEmotion>(`${emotionsPath}/${emotion.id}`, emotion)
        // return response.data

        // Mock implementation
        return emotion
    }
)

export const deleteEmotion = createAsyncThunk(
    'emotions/deleteEmotion',
    async (emotionId: string) => {
        // await api.delete(`${emotionsPath}/${emotionId}`)
        
        // Mock implementation
        return emotionId
    }
)
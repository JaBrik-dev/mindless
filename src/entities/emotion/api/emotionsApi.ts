import { createAsyncThunk } from '@reduxjs/toolkit'
import { baseApiInstance } from '@shared/api'
import { emotionsPath } from '../config'
import { IEmotion } from '../model'
import { IResponse } from '@shared/model'

const api = baseApiInstance

export const fetchEmotions = createAsyncThunk(
    'emotions/fetchEmotions',
    async (moodId: string) => {
        const response = await api.get<IResponse<IEmotion[]>>(
            `${emotionsPath}?mood_id=${moodId}`
        )

        return response.data

        // Mock implementation
        // const emotions: IEmotion[] = [
        //     { id: '1', title: 'Спокойствие' },
        //     { id: '2', title: 'Радость' },
        //     { id: '3', title: 'Грусть' },
        //     { id: '4', title: 'Усталость' },
        //     { id: '5', title: 'Злость' },
        //     { id: '6', title: 'Страх' },
        //     { id: '7', title: 'Надежда' },
        //     { id: '8', title: 'Воодушевление' },
        // ]

        // return emotions
    }
)

// export const createEmotion = createAsyncThunk(
//     'emotions/createEmotion',
//     async (emotion: Omit<IEmotion, 'id'>) => {
//         // const response = await api.post<IEmotion>(`${emotionsPath}`, emotion)
//         // return response.data

//         // Mock implementation
//         return {
//             ...emotion,
//             id: Math.random().toString(36).substring(2, 9),
//         } as IEmotion
//     }
// )

// export const updateEmotion = createAsyncThunk(
//     'emotions/updateEmotion',
//     async (emotion: IEmotion) => {
//         // const response = await api.put<IEmotion>(`${emotionsPath}/${emotion.id}`, emotion)
//         // return response.data

//         // Mock implementation
//         return emotion
//     }
// )

// export const deleteEmotion = createAsyncThunk(
//     'emotions/deleteEmotion',
//     async (emotionId: string) => {
//         // await api.delete(`${emotionsPath}/${emotionId}`)

//         // Mock implementation
//         return emotionId
//     }
// )

import { createAsyncThunk } from '@reduxjs/toolkit'
import { baseApiInstance } from '@shared/api'
import { moodsPath } from '../config'
import { IMood } from '../model'

import goodIcon from '@assets/icons/moods/good.svg'
import terribleIcon from '@assets/icons/moods/terrible.svg'
import sadIcon from '@assets/icons/moods/sad.svg'
import normalIcon from '@assets/icons/moods/normal.svg'

const api = baseApiInstance

export const fetchMoods = createAsyncThunk(
    'moods/fetchMoods',
    async () => {
        // const response = await api.get<IMood[]>(`${moodsPath}`)
        // return response.data

        // Mock implementation
        const moods: IMood[] = [
            {
                id: 'good',
                name: 'Отличное',
                color: '#E98900',
                icon: goodIcon,
            },
            {
                id: 'normal',
                name: 'Хорошее',
                color: '#FED101',
                icon: normalIcon,
            },
            {
                id: 'sad',
                name: 'Грустное',
                color: '#3997CA',
                icon: sadIcon,
            },
            {
                id: 'terrible',
                name: 'Ужасное',
                color: '#9358A0',
                icon: terribleIcon,
            },
        ]

        return moods
    }
)

// Interface for mood tracking records
interface IMoodRecord {
    id: string
    moodId: IMood['id']
    date: string  // ISO date string
}

export const fetchMoodHistory = createAsyncThunk(
    'moods/fetchMoodHistory',
    async () => {
        // const response = await api.get<IMoodRecord[]>(`${moodsPath}/history`)
        // return response.data

        // Mock implementation with some sample mood tracking history
        const today = new Date()
        const yesterday = new Date(today)
        yesterday.setDate(yesterday.getDate() - 1)
        
        const dayBefore = new Date(today)
        dayBefore.setDate(dayBefore.getDate() - 2)
        
        const moodHistory: IMoodRecord[] = [
            {
                id: '1',
                moodId: 'good',
                date: today.toISOString(),
            },
            {
                id: '2',
                moodId: 'normal',
                date: yesterday.toISOString(),
            },
            {
                id: '3',
                moodId: 'sad',
                date: dayBefore.toISOString(),
            },
        ]

        return moodHistory
    }
)

export const trackMood = createAsyncThunk(
    'moods/trackMood',
    async (moodData: { moodId: IMood['id'], date: string }) => {
        // const response = await api.post<IMoodRecord>(`${moodsPath}/track`, moodData)
        // return response.data

        // Mock implementation
        return {
            id: Math.random().toString(36).substring(2, 9),
            moodId: moodData.moodId,
            date: moodData.date,
        } as IMoodRecord
    }
)

export const updateMoodRecord = createAsyncThunk(
    'moods/updateMoodRecord',
    async (record: IMoodRecord) => {
        // const response = await api.put<IMoodRecord>(`${moodsPath}/history/${record.id}`, record)
        // return response.data

        // Mock implementation
        return record
    }
)

export const deleteMoodRecord = createAsyncThunk(
    'moods/deleteMoodRecord',
    async (recordId: string) => {
        // await api.delete(`${moodsPath}/history/${recordId}`)
        
        // Mock implementation
        return recordId
    }
)
import { createAsyncThunk } from '@reduxjs/toolkit'

import { baseApiInstance } from '@shared/api'

import { habitsPath } from '@entities/habit/config'

import { ICategory } from '../model'

const api = baseApiInstance

export const fetchHabits = createAsyncThunk('habits/fetchHabits', async () => {
    const response = await api.get<ICategory[]>(`${habitsPath}`)
    return response.data
})

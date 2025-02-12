import { createAsyncThunk } from '@reduxjs/toolkit'

import { baseApiInstance } from '@shared/api'

import { habitsPath } from '@entities/habit/config'

import { IHabit } from './types'

class habitsApi {
    api = baseApiInstance

    fetchHabits = createAsyncThunk('habits/fetchHabits', async () => {
        const response = await this.api.get<IHabit[]>(`${habitsPath}`)
        return response.data
    })
}

export default habitsApi

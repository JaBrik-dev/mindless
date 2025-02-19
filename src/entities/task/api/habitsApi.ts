import { createAsyncThunk } from '@reduxjs/toolkit'

import { baseApiInstance } from '@shared/api'

import { ITask } from '../model'

const API_PATH = 'task'
const api = baseApiInstance

export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async () => {
    const response = await api.get<ITask[]>(API_PATH)
    return response.data
})

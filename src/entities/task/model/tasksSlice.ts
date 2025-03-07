import {
    fetchTasks,
    toggleFavoriteTask,
    createTask,
    deleteTask,
    updateTask
} from '../api'

import { IDefaultInitialSliceState, StateMachineStatuses } from '@shared/model'

import { createSlice } from '@reduxjs/toolkit'
import ITask from './ITask.interface'
import { getDefaultExtraReducers } from '@shared/lib/reduxSliceHelpers'

const initialState: IDefaultInitialSliceState<ITask[]> = {
    data: [],
    status: StateMachineStatuses.Idle,
}

const tasksSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        getDefaultExtraReducers<
            typeof initialState,
            ITask[],
            typeof fetchTasks
        >(builder, fetchTasks)
        .addCase(toggleFavoriteTask.fulfilled, (state, action) => {
            const { id, isFavorite } = action.payload
            state.data = state.data.map(task => {
                if (task.id === id) {
                    return {
                        ...task,
                        isFavorite: !task.isFavorite
                    }
                }
                return task
            })
        })
        .addCase(createTask.fulfilled, (state, action) => {
            state.data.push(action.payload)
        })
        .addCase(deleteTask.fulfilled, (state, action) => {
            const taskId = action.payload
            state.data = state.data.filter(task => task.id !== taskId)
        })
        .addCase(updateTask.fulfilled, (state, action) => {
            const updatedTask = action.payload
            state.data = state.data.map(task => {
                if (task.id === updatedTask.id) {
                    return updatedTask
                }
                return task
            })
        })
    },
})

const { reducer } = tasksSlice

export default reducer
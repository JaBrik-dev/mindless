import {
    fetchTasks,
    setFavoriteTask,
    createTask,
    updateTask,
    setCompletedTask,
} from '../api'

import {
    IDefaultInitialSliceState,
    IResponse,
    StateMachineStatuses,
} from '@shared/model'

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
    reducers: {
        setTasksStatus: (state, action: { payload: StateMachineStatuses }) => {
            state.status = action.payload
        },
    },
    extraReducers: (builder) => {
        getDefaultExtraReducers<
            typeof initialState,
            IResponse<ITask[]>,
            typeof fetchTasks
        >(builder, fetchTasks)
            .addCase(setFavoriteTask.fulfilled, (state, action) => {
                const { id } = action.payload.data
                state.data = state.data.map((task) => {
                    if (task.id === id) {
                        return {
                            ...task,
                            is_favorite: !task.is_favorite,
                        }
                    }
                    return task
                })
            })
            .addCase(createTask.fulfilled, (state, action) => {
                state.data.push(action.payload.data)
            })
            .addCase(setCompletedTask.fulfilled, (state, action) => {
                const { taskId, isChecked } = action.payload

                state.data = state.data.map((task) => {
                    if (task.id === taskId) {
                        return { ...task, is_checked: isChecked }
                    }

                    return task
                })
            })
            .addCase(updateTask.fulfilled, (state, action) => {
                const updatedTask = action.payload
                state.data = state.data.map((task) => {
                    if (task.id === updatedTask.id) {
                        return updatedTask
                    }
                    return task
                })
            })
    },
})

const { reducer, actions } = tasksSlice
export const { setTasksStatus } = actions

export default reducer

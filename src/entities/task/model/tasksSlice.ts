import { fetchTasks } from '../api'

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
    },
})

const { reducer } = tasksSlice

export default reducer

import {
    fetchTaskCategories,
    createTaskCategory,
    updateTaskCategory,
    deleteTaskCategory,
} from '../api'

import {
    IDefaultInitialSliceState,
    IResponse,
    StateMachineStatuses,
} from '@shared/model'

import { createSlice } from '@reduxjs/toolkit'
import { getDefaultExtraReducers } from '@shared/lib/reduxSliceHelpers'
import ITaskCategory from './ITaskCategory.interface'

const initialState: IDefaultInitialSliceState<ITaskCategory[]> = {
    data: [],
    status: StateMachineStatuses.Idle,
}

const taskCategoriesSlice = createSlice({
    name: 'taskCategories',
    initialState,
    reducers: {
        setTaskCategoriesStatus: (
            state,
            action: { payload: StateMachineStatuses }
        ) => {
            state.status = action.payload
        },
    },
    extraReducers: (builder) => {
        getDefaultExtraReducers<
            typeof initialState,
            IResponse<ITaskCategory[]>,
            typeof fetchTaskCategories
        >(builder, fetchTaskCategories)
            .addCase(createTaskCategory.fulfilled, (state, action) => {
                state.data.push(action.payload)
            })
            .addCase(updateTaskCategory.fulfilled, (state, action) => {
                const updatedCategory = action.payload
                state.data = state.data.map((category) => {
                    if (category.id === updatedCategory.id) {
                        return updatedCategory
                    }
                    return category
                })
            })
            .addCase(deleteTaskCategory.fulfilled, (state, action) => {
                const categoryId = action.payload
                state.data = state.data.filter(
                    (category) => category.id !== categoryId
                )
            })
    },
})

const { reducer, actions } = taskCategoriesSlice
export const { setTaskCategoriesStatus } = actions

export default reducer

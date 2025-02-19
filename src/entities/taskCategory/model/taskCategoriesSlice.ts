import { fetchHabits } from '../api'

import { IDefaultInitialSliceState, StateMachineStatuses } from '@shared/model'

import { createSlice } from '@reduxjs/toolkit'
import { getDefaultExtraReducers } from '@shared/lib/reduxSliceHelpers'
import ICategory from './ICategory.interface'

const initialState: IDefaultInitialSliceState<ICategory[]> = {
    data: [],
    status: StateMachineStatuses.Idle,
}

const taskCategoriesSlice = createSlice({
    name: 'taskCategories',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        getDefaultExtraReducers<
            typeof initialState,
            ICategory[],
            typeof fetchHabits
        >(builder, fetchHabits)
    },
})

const { reducer } = taskCategoriesSlice

export default reducer

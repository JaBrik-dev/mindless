import { fetchHabits } from '../api'

import { IDefaultInitialSliceState, StateMachineStatuses } from '@shared/model'

import { createSlice } from '@reduxjs/toolkit'
import { getDefaultExtraReducers } from '@shared/lib/reduxSliceHelpers'
import IHabit from './IHabit.interface'

const initialState: IDefaultInitialSliceState<IHabit[]> = {
    data: [],
    status: StateMachineStatuses.Idle,
}

const habitsSlice = createSlice({
    name: 'habits',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        getDefaultExtraReducers<
            typeof initialState,
            IHabit[],
            typeof fetchHabits
        >(builder, fetchHabits)
    },
})

const { reducer } = habitsSlice

export default reducer

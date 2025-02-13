import { habitsApi } from '../api'

import IInitialHabitSliceState from './IInitialHabitSliceState.interface'

import { StateMachineStatuses } from '@shared/model'

import { createSlice } from '@reduxjs/toolkit'

const { fetchHabits } = new habitsApi()

const initialState: IInitialHabitSliceState = {
    habits: [],
    status: StateMachineStatuses.Idle,
}

const habitsSlice = createSlice({
    name: 'habits',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchHabits.pending, (state) => {
                state.status = StateMachineStatuses.Loading
            })
            .addCase(fetchHabits.fulfilled, (state, action) => {
                state.habits = action.payload
                state.status = StateMachineStatuses.Idle
            })
            .addCase(fetchHabits.rejected, (state) => {
                state.status = StateMachineStatuses.Error
            })
    },
})

const { reducer } = habitsSlice

export default reducer

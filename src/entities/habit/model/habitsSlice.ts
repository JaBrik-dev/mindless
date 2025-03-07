import { fetchHabits } from '../api'

import { IDefaultInitialSliceState, StateMachineStatuses } from '@shared/model'

import { createSlice } from '@reduxjs/toolkit'
import { getDefaultExtraReducers } from '@shared/lib/reduxSliceHelpers'
import IHabit from './IHabit.interface'
import { changeHabitCount } from '../api/habitsApi'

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
        >(builder, fetchHabits).addCase(
            changeHabitCount.fulfilled,
            (state, action) => {
                const newHabits = state.data.map((habit) => {
                    if (habit.id === action.payload.id) {
                        return action.payload
                    }

                    return habit
                })

                state.data = newHabits
            }
        )
    },
})

const { reducer } = habitsSlice

export default reducer

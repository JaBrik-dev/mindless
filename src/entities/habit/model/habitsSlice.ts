import { createHabit, deleteHabit, fetchHabits } from '../api'

import {
    IDefaultInitialSliceState,
    IResponse,
    StateMachineStatuses,
} from '@shared/model'

import { createSlice } from '@reduxjs/toolkit'
import { getDefaultExtraReducers } from '@shared/lib/reduxSliceHelpers'
import IHabit from './IHabit.interface'
import { changeHabitCount } from '../api'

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
            IResponse<IHabit[]>,
            typeof fetchHabits
        >(builder, fetchHabits)
            .addCase(changeHabitCount.fulfilled, (state, action) => {
                const newHabits = state.data.map((habit) => {
                    const data = action.payload.data

                    if (habit.id === data.id) {
                        return {
                            ...habit,
                            current_number_of_injections:
                                data.current_number_of_injections,
                        }
                    }

                    return habit
                })

                state.data = newHabits
            })
            .addCase(createHabit.fulfilled, (state, action) => {
                const data = action.payload.data

                state.data = [...state.data, data]
            })
            .addCase(deleteHabit.fulfilled, (state, action) => {
                const deleteHabitId = action.payload.data.habit_id

                const newHabits = state.data.filter(
                    ({ id }) => id !== deleteHabitId
                )

                state.data = newHabits
            })
    },
})

const { reducer } = habitsSlice

export default reducer

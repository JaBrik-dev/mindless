import { createAsyncThunk } from '@reduxjs/toolkit'

import { baseApiInstance } from '@shared/api'

import { habitsPath } from '@entities/habit/config'

// import briefcase from '@assets/icons/category-icons/briefcase.svg'

import { IHabit } from '../model'
import { IResponse } from '@shared/model'

const _api = baseApiInstance

export const fetchHabits = createAsyncThunk('habits/fetchHabits', async () => {
    const response = await _api.get<IResponse<IHabit[]>>(`${habitsPath}`)
    return response.data
})

export const createHabit = createAsyncThunk(
    'habits/createHabit',
    async (habit: {
        desired_number_of_injections: number
        icon: string
        title: string
    }) => {
        const response = await _api.post<IResponse<IHabit>>(
            `${habitsPath}`,
            habit
        )
        return response.data
    }
)

export const deleteHabit = createAsyncThunk(
    'habits/deleteHabit',
    async (habitId: string) => {
        const response = await _api.delete<IResponse<{ habit_id: string }>>(
            `${habitsPath}?id=${habitId}`
        )
        return response.data

        // Mock implementation
        // const newHabit: IHabit = {
        //     id: uniqueId('10'),
        //     desired_number_of_injections: habit.desired_number_of_injections,
        //     current_number_of_injections: 0,
        //     color: '#000',
        //     icon: habit.icon,
        // }

        // return newHabit
    }
)

export const changeHabitCount = createAsyncThunk(
    'habits/changeHabitCount',
    async (habit: { count: number; habitId: string }) => {
        const response = await _api.patch<IResponse<IHabit>>(
            `${habitsPath}?id=${habit.habitId}&number_of_injections=${habit.count}`
        )
        return response.data

        // const changedHabit = {
        //     id: habit.habitId,
        //     current_number_of_injections: habit.count,
        // }

        // return changedHabit
    }
)

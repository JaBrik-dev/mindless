import { createAsyncThunk } from '@reduxjs/toolkit'

// import { baseApiInstance } from '@shared/api'

// import { habitsPath } from '@entities/habit/config'

import briefcase from '@assets/icons/category-icons/briefcase.svg'

import { IHabit } from '../model'

// const api = baseApiInstance

export const fetchHabits = createAsyncThunk('habits/fetchHabits', async () => {
    // const response = await api.get<IHabit[]>(`${habitsPath}`)
    // return response.data

    const habits: IHabit[] = [
        {
            id: '1',
            finalCount: 10,
            currentCount: 1,
            color: 'red',
            icon: briefcase,
        },
        {
            id: '2',
            finalCount: 10,
            currentCount: 1,
            color: 'red',
            icon: briefcase,
        },
        {
            id: '3',
            finalCount: 10,
            currentCount: 1,
            color: 'red',
            icon: briefcase,
        },
    ]

    return habits
})

export const changeHabitCount = createAsyncThunk(
    'habits/changeHabitCount',
    async (habit: { count: number; habitId: string }) => {
        // const response = await api.get<IHabit[]>(`${habitsPath}`)
        // return response.data

        const habits: IHabit = {
            id: habit.habitId,
            finalCount: 10,
            currentCount: habit.count,
            color: 'red',
            icon: briefcase,
        }

        return habits
    }
)

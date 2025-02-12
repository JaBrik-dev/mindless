import { RootState } from '@shared/config/redux/types'

export function getHabits(state: RootState) {
    const habits = state.habits

    return habits
}

export function getHabitById(state: RootState, habitId: string) {
    const habit = state.habits.find(({ id }) => habitId === id)

    return habit
}

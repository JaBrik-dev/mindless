export function getHabits(state: RootState) {
    const habits = state.habits.data

    return habits
}

export function getHabitById(state: RootState, habitId: string) {
    const habit = state.habits.data.find(({ id }) => habitId === id)

    return habit
}

export const getHabitsStatus = (state: RootState) => {
    const status = state.habits.status

    return status
}

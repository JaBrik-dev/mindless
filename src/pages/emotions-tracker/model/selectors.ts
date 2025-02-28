export function getCurrScreenNum(state: RootState) {
    const { currScreenNum } = state.emotionPage

    return currScreenNum
}

// export function getHabitById(state: RootState, habitId: string) {
//     const habit = state.habits.find(({ id }) => habitId === id)

//     return habit
// }

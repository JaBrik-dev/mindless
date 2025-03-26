import IHabit from './IHabit.interface'

import habits from './habitsSlice'
import { getHabits, getHabitById, getHabitsStatus } from './selectors'

export type { IHabit }

export { getHabitById, getHabits, habits, getHabitsStatus }

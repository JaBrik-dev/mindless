import { StateMachineStatuses } from '@shared/model'

import IHabit from './IHabit.interface'

interface IInitialHabitSliceState {
    habits: IHabit[]
    status: StateMachineStatuses
}

export default IInitialHabitSliceState

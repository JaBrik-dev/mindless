import { StateMachineStatuses } from '@shared/api/types'

import { IHabit } from '@entities/habit/api/types'

interface IInitialHabitSliceState {
    habits: IHabit[]
    status: StateMachineStatuses
}

export default IInitialHabitSliceState

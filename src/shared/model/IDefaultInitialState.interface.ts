import StateMachineStatuses from './StateMachineStatuses.enum'

interface IDefaultInitialSliceState<T extends object> {
    data: T
    status: StateMachineStatuses
}

export default IDefaultInitialSliceState

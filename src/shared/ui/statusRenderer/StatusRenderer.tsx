import { JSX } from 'react'
import { StateMachineStatuses } from '@shared/model'
import ErrorComponent from '../errorComponent/ErrorComponent'
import LoadingComponent from '../loadingComponent/LoadingComponent'

interface IProps {
    status: StateMachineStatuses
    component: JSX.Element
    loadingComponent?: JSX.Element
    errorComponent?: JSX.Element
}

function StatusRenderer({
    status,
    component,
    loadingComponent = <LoadingComponent />,
    errorComponent = <ErrorComponent />,
}: IProps) {
    const targetComponent =
        status === StateMachineStatuses.Idle ? component : null
    const loadComponent =
        status === StateMachineStatuses.Loading ? loadingComponent : null
    const errComponent =
        status === StateMachineStatuses.Error ? errorComponent : null

    return (
        <>
            {targetComponent}
            {loadComponent}
            {errComponent}
        </>
    )
}

export default StatusRenderer

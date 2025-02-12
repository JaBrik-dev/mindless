import { ReactNode } from 'react'

import { Provider } from 'react-redux'
import store from '@shared/config/redux/store'

interface IProps {
    children: ReactNode
}

function ReduxProvider({ children }: IProps) {
    return <Provider store={store}>{children}</Provider>
}

export default ReduxProvider

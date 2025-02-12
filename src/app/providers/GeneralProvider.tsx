import { ReactNode } from 'react'

import CustomThemeProvider from './CustomThemeProvider'
import ReduxProvider from './ReduxProvider'

interface IProps {
    children: ReactNode
}

function GeneralProvider({ children }: IProps) {
    return (
        <CustomThemeProvider>
            <ReduxProvider>{children}</ReduxProvider>
        </CustomThemeProvider>
    )
}

export default GeneralProvider

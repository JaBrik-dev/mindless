import { ReactNode } from 'react'

import CustomThemeProvider from './CustomThemeProvider'
import ReduxProvider from './ReduxProvider'
import LocaleProvider from './LocaleProvider'

interface IProps {
    children: ReactNode
}

function GeneralProvider({ children }: IProps) {
    return (
        <CustomThemeProvider>
            <LocaleProvider>
                <ReduxProvider>{children}</ReduxProvider>
            </LocaleProvider>
        </CustomThemeProvider>
    )
}

export default GeneralProvider

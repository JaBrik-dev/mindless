import { ReactNode } from 'react'

import CustomThemeProvider from './CustomThemeProvider'
import ReduxProvider from './ReduxProvider'
import LocaleProvider from './LocaleProvider'
import { Container } from '@mui/material'

interface IProps {
    children: ReactNode
}

function GeneralProvider({ children }: IProps) {
    return (
        <CustomThemeProvider>
            <LocaleProvider>
                <ReduxProvider>
                    <Container>{children}</Container>
                </ReduxProvider>
            </LocaleProvider>
        </CustomThemeProvider>
    )
}

export default GeneralProvider

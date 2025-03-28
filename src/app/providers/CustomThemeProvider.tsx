import { CssBaseline, ThemeProvider } from '@mui/material'
import { ReactNode } from 'react'
import { mainTheme } from '@shared/config'

interface IProps {
    children: ReactNode
}

const CustomThemeProvider = ({ children }: IProps) => {
    return (
        <ThemeProvider theme={mainTheme}>
            {children}
            <CssBaseline />
        </ThemeProvider>
    )
}

export default CustomThemeProvider

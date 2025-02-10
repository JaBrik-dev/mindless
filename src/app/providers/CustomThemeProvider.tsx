import { ThemeProvider } from '@mui/material'
import { ReactNode } from 'react'
import { mainTheme } from '@shared/config/theme'

interface IProps {
    children: ReactNode
}

const CustomThemeProvider = ({ children }: IProps) => {
    return <ThemeProvider theme={mainTheme}>{children}</ThemeProvider>
}

export default CustomThemeProvider

import { Typography } from '@mui/material'
import { ReactNode } from 'react'

interface IProps {
    children: ReactNode
}

function ErrorText({ children }: IProps) {
    return (
        <Typography align="center" color="error">
            {children}
        </Typography>
    )
}

export default ErrorText

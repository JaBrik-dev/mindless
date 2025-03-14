import { Alert } from '@mui/material'

interface IProps {
    text?: string
}

function ErrorComponent({ text }: IProps) {
    return (
        <Alert variant="filled" severity="error">
            {text ??
                'Произошла непредвиденная ошибка, попробуйте перезагрузить страницу'}
        </Alert>
    )
}

export default ErrorComponent

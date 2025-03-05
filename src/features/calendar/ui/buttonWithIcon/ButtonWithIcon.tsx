import { Button, ButtonProps } from '@mui/material'

function ButtonWithIcon({ children, sx, ...props }: ButtonProps) {
    return (
        <Button
            variant="contained"
            sx={{
                fontSize: '16px !important',
                minWidth: '32px !important',
                height: '32px',
                boxShadow: 'none',
                '&:hover': {
                    boxShadow: 'none',
                },
                ...sx,
            }}
            color="secondary"
            {...props}
        >
            {children}
        </Button>
    )
}

export default ButtonWithIcon

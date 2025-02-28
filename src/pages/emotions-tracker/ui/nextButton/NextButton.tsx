import { Box, Button, ButtonProps } from '@mui/material'
import useCurrScreen from '@pages/emotions-tracker/lib/tracker/useCurrScreen'

function NextButton({ children, onClick, ...props }: ButtonProps) {
    const { nextScreen } = useCurrScreen()

    return (
        <Box
            sx={{
                mt: '52px',
                display: 'flex',
                justifyContent: 'center',
            }}
        >
            <Button
                {...props}
                onClick={(e) => {
                    nextScreen()
                    if (onClick) {
                        onClick(e)
                    }
                }}
                sx={{
                    padding: '10px 70px !important',
                }}
                color="secondary"
                variant="contained"
            >
                {children}
            </Button>
        </Box>
    )
}

export default NextButton

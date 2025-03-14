import { Box, CircularProgress } from '@mui/material'

function LoadingComponent() {
    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            <CircularProgress color="secondary" />
        </Box>
    )
}

export default LoadingComponent

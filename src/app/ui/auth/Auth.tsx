import { useEffect } from 'react'
import { useInitData } from '@vkruglikov/react-telegram-web-app'

import { auth } from '@app/api'

import { LoadingComponent } from '@shared/ui'
import { Box, Typography } from '@mui/material'

function Auth() {
    const [, initData] = useInitData()

    useEffect(() => {
        // if (!initData) return

        localStorage.setItem('token', 'data.token')
        localStorage.setItem('refresh', 'data.refresh_token')
        location.reload()
        // auth(initData).then((data) => {
        //     localStorage.setItem('token', data.token)
        //     localStorage.setItem('refresh', data.refresh_token)
        //     location.reload()
        // })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <Box
            sx={{
                width: '100%',
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            <LoadingComponent />
            <Typography variant="h5">Авторизация</Typography>
        </Box>
    )
}

export default Auth

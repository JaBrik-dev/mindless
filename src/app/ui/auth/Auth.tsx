import { useContext, useEffect } from 'react'
import { useInitData } from '@vkruglikov/react-telegram-web-app'

import { auth } from '@app/api'

import { LoadingComponent } from '@shared/ui'
import { Box, Typography } from '@mui/material'
import { setCookiesItem } from '@shared/lib/cookies'
import { AuthContext } from '@app/providers/AuthProvider'

function Auth() {
    const [initDataUnsafe, initData] = useInitData()

    const { setAuth } = useContext(AuthContext)

    useEffect(() => {
        if (!initData || !initDataUnsafe?.user) return

        const data = {
            data: initData,
            userId: `${initDataUnsafe.user.id}`,
        }

        auth(data).then((resp) => {
            const data = resp.data

            setCookiesItem('token', data.access_token)
            setCookiesItem('refresh', data.refresh_token)

            setAuth(true)
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [initData])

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

import { useEffect } from 'react'
import { useInitData } from '@vkruglikov/react-telegram-web-app'

import { auth } from '@app/api'

import { LoadingComponent } from '@shared/ui'
import { Box, Typography } from '@mui/material'

function Auth() {
    const [initDataUnsafe, initData] = useInitData()

    useEffect(() => {
        if (!initData || !initDataUnsafe?.user) return

        // localStorage.setItem(
        //     'token',
        //     'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmcmVzaCI6ZmFsc2UsImlhdCI6MTczOTkxMTExOSwianRpIjoiNmRjY2NjZmItMTBmMi00OTVmLTg5ZjMtOGEyMDhkYWEyN2JmIiwidHlwZSI6ImFjY2VzcyIsInN1YiI6IjExMTExMSIsIm5iZiI6MTczOTkxMTExOSwiY3NyZiI6IjI3MmZmN2I5LWE2YjItNDc3OS05OGUzLWI4Mzc2ZDM1NzlhMyIsImV4cCI6MTc0NzY4NzExOX0.2Rf_zk2cnSDRuULlUyPILmhnhEQ6CfhPHIOfb8Ceu8o'
        // )
        // localStorage.setItem('refresh', 'data.refresh_token')
        // location.reload()
        const data = {
            data: initData,
            userId: `${initDataUnsafe.user.id}`,
        }

        auth(data).then((resp) => {
            const data = resp.data
            console.log(data)
            localStorage.setItem('token', data.access_token)
            localStorage.setItem('refresh', data.refresh_token)
            // location.reload()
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

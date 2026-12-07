import { Box, Button, Typography } from '@mui/material'
import { ReactNode } from 'react'
import { resetDemoData } from '@shared/api/demoApiAdapter'

interface IProps { children: ReactNode }
function DemoProvider({ children }: IProps) {
    const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true'
    if (!isDemoMode) return <>{children}</>
    const handleReset = () => { resetDemoData(); window.location.reload() }
    return (
        <>
            <Box sx={{ position: 'fixed', top: 8, right: 8, zIndex: 1500, display: 'flex', alignItems: 'center', gap: 1, px: 1.5, py: 0.5, borderRadius: 2, bgcolor: 'rgba(52, 51, 51, 0.92)', color: '#fff' }}>
                <Typography variant="caption">Демо-режим</Typography>
                <Button color="inherit" size="small" onClick={handleReset}>Сбросить</Button>
            </Box>
            {children}
        </>
    )
}
export default DemoProvider

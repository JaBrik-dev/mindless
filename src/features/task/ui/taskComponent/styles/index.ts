import { Box, styled } from '@mui/material'

export const TaskWrapper = styled(Box)({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
})

export const TaskCategory = styled(Box)({
    display: 'flex',
    borderRadius: '40px',
    alignItems: 'center',
    width: '52px',
    height: '52px',
    justifyContent: 'center',
})

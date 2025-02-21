import { Box, styled } from '@mui/material'
import { motion } from 'framer-motion'

export const TaskWrapper = styled(motion.div)({
    display: 'flex',
    justifyContent: 'space-between',
    // overflow: 'hidden',
    alignItems: 'center',
})

export const TaskCategory = styled(Box)({
    display: 'flex',
    borderRadius: '40px',
    alignItems: 'center',
    minWidth: '68px',
    minHeight: '68px',
    fontSize: '40px',
    justifyContent: 'center',
})

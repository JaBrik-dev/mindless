import { Box, Checkbox, Typography } from '@mui/material'

import StarIcon from '@assets/icons/star-icon.svg?react'
import CheckedStarIcon from '@assets/icons/star-icon-filled.svg?react'

import PrimaryCheckbox from '@assets/icons/primary-checkbox.svg?react'
import PrimaryCheckboxChecked from '@assets/icons/primary-checkbox-filled.svg?react'
import { TaskCategory, TaskWrapper } from './styles'

function TaskComponent() {
    return (
        <TaskWrapper>
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                }}
            >
                <Typography variant="body2">14:00</Typography>
                <TaskCategory
                    sx={{
                        backgroundColor: 'red',
                    }}
                ></TaskCategory>
                <Box>
                    <Typography fontWeight={700}>Сдать проект</Typography>
                    <Typography variant="body2">Написать реферат</Typography>
                </Box>
            </Box>
            <TaskWrapper>
                <Checkbox
                    icon={<StarIcon />}
                    checkedIcon={<CheckedStarIcon />}
                />
                <Checkbox
                    icon={<PrimaryCheckbox />}
                    checkedIcon={<PrimaryCheckboxChecked />}
                />
            </TaskWrapper>
        </TaskWrapper>
    )
}

export default TaskComponent

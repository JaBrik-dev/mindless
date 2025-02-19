import { useCallback, useEffect, useState } from 'react'

import { Box, Checkbox, Typography, useTheme } from '@mui/material'

import { ITask } from '@entities/task/model'

import dayjs from 'dayjs'

import { TaskWrapper } from './styles'

import StarIcon from '@assets/icons/star-icon.svg?react'
import CheckedStarIcon from '@assets/icons/star-icon-filled.svg?react'
import PrimaryCheckbox from '@assets/icons/primary-checkbox.svg?react'
import PrimaryCheckboxChecked from '@assets/icons/primary-checkbox-filled.svg?react'
import { RoundedButton } from '@shared/ui'

interface IProps {
    task: ITask
    handleDestroy: (taskId: string) => void
    destroyTimeSec?: number
}

function TaskComponent({ task, handleDestroy, destroyTimeSec = 0.5 }: IProps) {
    const { subtitle, title, category, isFavorite, date } = task

    const [isChecked, setIsChecked] = useState(false)
    const [isFavoriteChecked, setIsFavoriteChecked] = useState(isFavorite)
    const [opacity, setOpacity] = useState<1 | 0>(1)

    const handleToggleFavorite = useCallback(() => {
        setIsFavoriteChecked((favorite) => !favorite)
    }, [])

    const handleToggleChecked = useCallback(() => {
        setIsChecked((checked) => !checked)
    }, [])

    const theme = useTheme()

    useEffect(() => {
        if (isChecked) {
            setOpacity(0)
            setTimeout(() => {
                handleDestroy(task.id)
            }, 1000 * destroyTimeSec)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isChecked])

    return (
        <TaskWrapper
            sx={{
                opacity: opacity,
                transition: `${destroyTimeSec}s opacity`,
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                }}
            >
                <Typography fontSize={'0.625rem'} fontWeight={500}>
                    {dayjs(date).format('hh:mm')}
                </Typography>
                <RoundedButton
                    isActive
                    activeColor={
                        isChecked ? theme.palette.text.disabled : category.color
                    }
                    disabled
                >
                    {category.icon}
                </RoundedButton>
                <Box>
                    <Typography
                        lineHeight={'1.1'}
                        color={isChecked ? 'textDisabled' : 'secondary'}
                        sx={
                            isChecked
                                ? {
                                      textDecoration: 'line-through',
                                      textDecorationThickness: '2px',
                                  }
                                : null
                        }
                        fontWeight={700}
                        variant="h5"
                    >
                        {title}
                    </Typography>
                    <Typography
                        fontWeight={500}
                        color={isChecked ? 'textDisabled' : 'secondary'}
                        fontSize={'0.625rem'}
                    >
                        {subtitle}
                    </Typography>
                </Box>
            </Box>
            <TaskWrapper>
                <Checkbox
                    icon={<StarIcon />}
                    checked={isFavoriteChecked}
                    onClick={handleToggleFavorite}
                    checkedIcon={<CheckedStarIcon />}
                />
                <Checkbox
                    icon={<PrimaryCheckbox />}
                    sx={{
                        '& > svg': {
                            fontSize: '32px',
                        },
                    }}
                    checked={isChecked}
                    onClick={handleToggleChecked}
                    checkedIcon={<PrimaryCheckboxChecked />}
                />
            </TaskWrapper>
        </TaskWrapper>
    )
}

export default TaskComponent

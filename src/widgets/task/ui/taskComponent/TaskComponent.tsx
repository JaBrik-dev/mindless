import { memo, useCallback, useEffect, useMemo, useState } from 'react'

import { Box, BoxProps, Checkbox, Typography, useTheme } from '@mui/material'

import { ITask } from '@entities/task/model'

import dayjs from 'dayjs'

import { TaskWrapper } from './styles'

import StarIcon from '@assets/icons/star-icon.svg?react'
import CheckedStarIcon from '@assets/icons/star-icon-filled.svg?react'
import PrimaryCheckbox from '@assets/icons/primary-checkbox.svg?react'
import PrimaryCheckboxChecked from '@assets/icons/primary-checkbox-filled.svg?react'
import { RoundedButton } from '@shared/ui'

import SVG from 'react-inlinesvg'
import { isToday, isTomorrow } from 'date-fns'

import { isEqual } from 'lodash'
import { useAppDispatch } from '@shared/lib/appHooks'
import { setFavoriteTask } from '@entities/task/api'

interface IProps extends BoxProps {
    task: ITask
    handleDestroy: (taskId: string, isChecked: boolean) => void
    destroyTimeSec?: number
}

const TaskComponent = memo(
    ({ task, handleDestroy, destroyTimeSec = 0.5, sx }: IProps) => {
        const {
            description,
            title,
            base_category: category,
            is_favorite: isFavorite,
            expire_date: expireDate,
            is_checked: isTaskChecked,
            id,
        } = task

        const [isChecked, setIsChecked] = useState(isTaskChecked)
        const [isFavoriteChecked, setIsFavoriteChecked] = useState(isFavorite)

        const isDestroying = useMemo(() => {
            return isChecked !== isTaskChecked
        }, [isChecked, isTaskChecked])

        const dispatch = useAppDispatch()

        const handleToggleFavorite = useCallback(() => {
            setIsFavoriteChecked((favorite) => {
                const newFavorite = !favorite

                dispatch(
                    setFavoriteTask({ taskId: id, isFavorite: newFavorite })
                )
                return newFavorite
            })
        }, [dispatch, id])

        const handleToggleChecked = useCallback(() => {
            setIsChecked((checked) => !checked)
        }, [])

        const theme = useTheme()

        useEffect(() => {
            if (isDestroying) {
                handleDestroy(task.id, isChecked)

                setTimeout(() => {
                    if (isDestroying) {
                        handleToggleChecked()
                    }
                }, 1000)
            }
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [isDestroying])

        return (
            <TaskWrapper
                initial={{
                    height: 0,
                    opacity: 0,
                    // margin: 0,
                    transition: {
                        duration: destroyTimeSec,
                        height: {
                            delay: destroyTimeSec,
                            duration: destroyTimeSec,
                            ease: 'easeInOut',
                        },
                        margin: {
                            delay: destroyTimeSec,
                            duration: destroyTimeSec,
                            ease: 'easeInOut',
                        },
                    },
                }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{
                    opacity: 0,
                    height: 0,
                    margin: 0,
                    transition: {
                        duration: destroyTimeSec,
                        height: {
                            delay: destroyTimeSec,
                            duration: destroyTimeSec,
                            ease: 'easeInOut',
                        },
                        margin: {
                            delay: destroyTimeSec,
                            duration: destroyTimeSec,
                            ease: 'easeInOut',
                        },
                    },
                }}
                transition={{ duration: destroyTimeSec }}
                sx={{
                    ...sx,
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
                        {isToday(expireDate) || isTomorrow(expireDate)
                            ? dayjs(expireDate).format('HH:mm')
                            : dayjs(expireDate).format('DD.MM')}
                    </Typography>
                    <RoundedButton
                        isActive
                        activeColor={
                            isChecked
                                ? theme.palette.text.disabled
                                : category.color
                        }
                        disabled
                    >
                        <SVG src={category.icon} />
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
                            variant="h5"
                        >
                            {title}
                        </Typography>
                        <Typography
                            fontWeight={500}
                            color={isChecked ? 'textDisabled' : 'secondary'}
                            fontSize={'0.625rem'}
                        >
                            {description}
                        </Typography>
                    </Box>
                </Box>
                <TaskWrapper>
                    <Checkbox
                        icon={<StarIcon />}
                        checked={isFavoriteChecked}
                        onClick={handleToggleFavorite}
                        inputProps={{
                            "aria-label": "favorite-checkbox"
                        }}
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
                        inputProps={{
                            "aria-label": "task-complete-checkbox"
                        }}
                        disabled={isDestroying}
                        onClick={handleToggleChecked}
                        checkedIcon={<PrimaryCheckboxChecked />}
                    />
                </TaskWrapper>
            </TaskWrapper>
        )
    },
    (prevProps, nextProps) => {
        return isEqual(prevProps.task, nextProps.task)
    }
)

export default TaskComponent

import { useEffect, useMemo, useState } from 'react'

import { ITask } from '@entities/task/model'
import { TaskComponent } from '@widgets/task/ui'

import { AnimatePresence } from 'framer-motion'
import { Box, BoxProps, Button, Typography } from '@mui/material'

interface IProps extends BoxProps {
    label?: string
    items: ITask[]
    handleDestroy: (taskId: string) => void
}

function TasksList({ items, label, handleDestroy, ...props }: IProps) {
    const [tasks, setTasks] = useState(items)

    useEffect(() => {
        setTasks(items)
    }, [items])

    const renderItems = useMemo(() => {
        return tasks.map(({ ...task }) => {
            return (
                <TaskComponent
                    sx={{
                        mt: '32px',
                    }}
                    handleDestroy={handleDestroy}
                    key={task.id}
                    task={task}
                />
            )
        })
    }, [handleDestroy, tasks])

    return (
        <>
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                }}
                {...props}
            >
                {label ? (
                    <Button
                        fullWidth
                        disabled
                        color="secondary"
                        variant="contained"
                    >
                        {label}
                    </Button>
                ) : null}
                <AnimatePresence>
                    {renderItems.length ? (
                        renderItems
                    ) : (
                        <Typography mt={'32px'} textAlign={'center'}>
                            Нет задач за этот период
                        </Typography>
                    )}
                </AnimatePresence>
            </Box>
        </>
    )
}

export default TasksList

import { ITask } from '@entities/task/model'
import { TaskComponent } from '@widgets/task/ui'

import Icon from '@assets/icons/category-icons/briefcase.svg?react'
import { Box, BoxProps } from '@mui/material'
import { useState } from 'react'

const data: ITask[] = [
    {
        id: '1',
        date: new Date(),
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '1',
            name: 'work',
            color: '#FF8696',
            icon: <Icon />,
        },
    },
    {
        id: '2',
        date: new Date(),
        title: 'Сдать проект',
        subtitle: 'Написать реферат',
        isFavorite: true,
        category: {
            id: '1',
            name: 'work',
            color: '#FF8696',
            icon: <Icon />,
        },
    },
]

function TasksList({ ...props }: BoxProps) {
    const [tasks, setTasks] = useState(data)

    const handleDestroy = (taskId: string) => {
        setTasks((tasks) =>
            tasks.filter(({ id }) => {
                console.log(id === taskId)

                return id !== taskId
            })
        )
    }

    const items = tasks.map(({ ...task }) => {
        return (
            <TaskComponent
                handleDestroy={handleDestroy}
                key={task.id}
                task={task}
            />
        )
    })

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: '32px',
            }}
            {...props}
        >
            {items}
        </Box>
    )
}

export default TasksList

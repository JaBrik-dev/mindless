import { ITasks } from '@pages/tasks/model'
import { ITask } from '@entities/task/model'

import findTaskById from './findTaskById'
import getTaskCategoryLabelByDate from './getTaskCategoryByDate'

function toggleTaskComplete(tasks: ITasks, taskId: string) {
    const targetTasks = findTaskById(tasks, taskId)

    targetTasks.forEach(({ category, label }) => {
        const task = tasks[category][label][taskId]

        delete tasks[category][label][taskId]

        const newTask: ITask = {
            ...task,
            is_checked: !task.is_checked,
        }
        const newLabel = getTaskCategoryLabelByDate(
            new Date(newTask.expire_date),
            newTask.is_checked
        )

        if (!tasks[category][newLabel]) {
            tasks[category][newLabel] = {}
        }

        tasks[category][newLabel][taskId] = newTask
    })
}

export default toggleTaskComplete

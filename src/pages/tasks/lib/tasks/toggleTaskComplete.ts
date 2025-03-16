import { ITasks } from '@pages/tasks/model'
import findTaskById from './findTaskById'
import getTaskCategoryLabelByDate from './getTaskCategoryByDate'

function toggleTaskComplete(tasks: ITasks, taskId: string) {
    const targetTasks = findTaskById(tasks, taskId)

    targetTasks.forEach(({ category, label }) => {
        const task = tasks[category][label][taskId]

        delete tasks[category][label][taskId]

        const newTask = {
            ...task,
            isChecked: !task.isChecked,
        }
        const newLabel = getTaskCategoryLabelByDate(
            new Date(newTask.date),
            newTask.isChecked
        )

        if (!tasks[category][newLabel]) {
            tasks[category][newLabel] = {}
        }

        tasks[category][newLabel][taskId] = newTask
    })
}

export default toggleTaskComplete

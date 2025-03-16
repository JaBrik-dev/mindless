import { ITasks } from '@pages/tasks/model'

function findTaskById(tasks: ITasks, taskId: string) {
    const foundTasks: { category: string; label: string }[] = []

    for (const category in tasks) {
        for (const label in tasks[category]) {
            const task = tasks[category][label][taskId]

            if (task) {
                foundTasks.push({ category, label })
            }
        }
    }

    return foundTasks
}

export default findTaskById

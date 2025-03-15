import { ITask } from '@entities/task/model'
import { ITasks, TaskPageCategory } from '@pages/tasks/model'

import getTaskCategoryLabelByDate from './getTaskCategoryByDate'

function formatTasks(tasks: ITask[], taskCategories: TaskPageCategory[]) {
    const categories: ITasks = {}

    tasks.forEach(({ date, id, isChecked, ...task }) => {
        const categoryLabel = getTaskCategoryLabelByDate(
            new Date(date),
            isChecked
        )

        taskCategories.forEach(({ id }) => {
            if (!id) return

            if (!categories[id]) {
                categories[id] = {}
            }

            if (!categoryLabel.length || !categories[id]) return

            if (!categories[id][categoryLabel]) {
                categories[id][categoryLabel] = {}
            }
        })

        if (
            categories[task.category.id] &&
            categories['all'] &&
            categories['all'][categoryLabel] &&
            categories[task.category.id][categoryLabel]
        ) {
            categories[task.category.id][categoryLabel][id] = {
                ...task,
                isChecked,
                id,
                date,
            }
            categories['all'][categoryLabel][id] = {
                ...task,
                isChecked,
                id,
                date,
            }
        }
    })

    console.log(categories)

    return categories
}

export default formatTasks

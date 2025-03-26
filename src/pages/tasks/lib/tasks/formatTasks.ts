import { ITask } from '@entities/task/model'
import { ITasks, TaskPageCategory } from '@pages/tasks/model'

import getTaskCategoryLabelByDate from './getTaskCategoryByDate'

function formatTasks(tasks: ITask[], taskCategories: TaskPageCategory[]) {
    const categories: ITasks = {}

    tasks.forEach(({ expire_date, id, is_checked, ...task }) => {
        const categoryLabel = getTaskCategoryLabelByDate(
            new Date(expire_date),
            is_checked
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
            categories[task.base_category.id] &&
            categories['all'] &&
            categories['all'][categoryLabel] &&
            categories[task.base_category.id][categoryLabel]
        ) {
            categories[task.base_category.id][categoryLabel][id] = {
                ...task,
                is_checked,
                id,
                expire_date,
            }
            categories['all'][categoryLabel][id] = {
                ...task,
                is_checked,
                id,
                expire_date,
            }
        }
    })

    return categories
}

export default formatTasks

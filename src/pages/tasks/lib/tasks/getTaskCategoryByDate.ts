import { tasksCategories } from '@pages/tasks/config'

function getTaskCategoryLabelByDate(date: Date) {
    let label: string = ''

    tasksCategories.forEach(({ name, filter }) => {
        if (filter(date)) {
            label = name
        }
    })

    return label
}

export default getTaskCategoryLabelByDate

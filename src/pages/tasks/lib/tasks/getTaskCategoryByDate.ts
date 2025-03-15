import { tasksCategories } from '@pages/tasks/config'

function getTaskCategoryLabelByDate(date: Date, isChecked: boolean) {
    let label: string = ''

    tasksCategories.forEach(({ name, filter }) => {
        if (filter(date, isChecked)) {
            label = name
        }
    })

    return label
}

export default getTaskCategoryLabelByDate

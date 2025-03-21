import { ITaskCategory } from '@entities/taskCategory/@x/task'

interface ITask {
    id: string
    expire_date: string
    title: string
    description: string
    is_favorite: boolean
    is_checked: boolean
    category: ITaskCategory
}

export default ITask

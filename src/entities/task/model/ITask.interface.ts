import { ITaskCategory } from '@entities/taskCategory/@x/task'

interface ITask {
    id: string
    date: string
    title: string
    subtitle: string
    isFavorite: boolean
    category: ITaskCategory
}

export default ITask

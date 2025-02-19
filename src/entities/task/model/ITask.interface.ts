import { ICategory } from '@entities/taskCategory/@x/task'

interface ITask {
    id: string
    date: Date
    title: string
    subtitle: string
    isFavorite: boolean
    category: ICategory
}

export default ITask

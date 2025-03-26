import ITask from './ITask.interface'

type CreateTask = Omit<
    ITask,
    'is_checked' | 'is_favorite' | 'id' | 'base_category'
> & {
    time: string
    category_id: string
}

export default CreateTask

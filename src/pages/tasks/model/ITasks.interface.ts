import { ITask } from '@entities/task/model'

interface ITasks {
    [key: string]: {
        [key: string]: {
            [key: string]: ITask
        }
    }
}

export default ITasks

import tasks, { setTasksStatus } from './tasksSlice'
import {
    getTasks,
    getTaskById,
    getTasksByCategory,
    getTodayTasks,
    getTomorrowTasks,
    getThisWeekTasks,
    getLaterTasks,
    getFavoriteTasks,
    getTasksStatus,
} from './selectors'

import ITask from './ITask.interface'
import CreateTask from './CreateTask.type'

export type { ITask, CreateTask }

export {
    tasks,
    getTasks,
    getTaskById,
    getTasksByCategory,
    getTodayTasks,
    getTomorrowTasks,
    getThisWeekTasks,
    getLaterTasks,
    getFavoriteTasks,
    setTasksStatus,
    getTasksStatus,
}

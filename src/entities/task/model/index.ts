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
} from './selectors'
import ITask from './ITask.interface'

export type { ITask }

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
}

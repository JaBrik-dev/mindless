import { isToday, isTomorrow } from 'date-fns'
import { createSelector } from '@reduxjs/toolkit'
import { isThisWeekRuLocale } from '@shared/lib/date'

// Base selector
export const getTasks = (state: RootState) => {
    const tasks = state.tasks.data

    return tasks
}

export const getTasksStatus = (state: RootState) => {
    const status = state.tasks.status

    return status
}

// Memoized selectors for better performance
export const getTaskById = (state: RootState, taskId: string) =>
    getTasks(state).find(({ id }) => id === taskId)

export const getTasksByCategory = createSelector(
    [getTasks, (_, categoryId: string) => categoryId],
    (tasks, categoryId) => {
        if (categoryId === 'all') {
            return tasks
        }
        return tasks.filter((task) => task.base_category.id === categoryId)
    }
)

export const getTodayTasks = createSelector([getTasks], (tasks) => {
    return tasks.filter((task) => {
        try {
            return isToday(new Date(task.expire_date))
        } catch {
            return false
        }
    })
})

export const getTomorrowTasks = createSelector([getTasks], (tasks) => {
    return tasks.filter((task) => {
        try {
            return isTomorrow(new Date(task.expire_date))
        } catch {
            return false
        }
    })
})

export const getThisWeekTasks = createSelector([getTasks], (tasks) => {
    return tasks.filter((task) => {
        try {
            const taskDate = new Date(task.expire_date)
            return isThisWeekRuLocale(taskDate)
        } catch {
            return false
        }
    })
})

export const getLaterTasks = createSelector([getTasks], (tasks) => {
    return tasks.filter((task) => {
        try {
            return !isThisWeekRuLocale(new Date(task.expire_date))
        } catch {
            return false
        }
    })
})

export const getFavoriteTasks = createSelector([getTasks], (tasks) =>
    tasks.filter((task) => task.is_favorite)
)

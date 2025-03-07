import { RootState } from '@app/config/redux/store'
import { isToday, isTomorrow, isThisWeek } from 'date-fns'
import { createSelector } from '@reduxjs/toolkit'

// Base selector
export const getTasks = (state: RootState) => state.tasks?.data || []

// Memoized selectors for better performance
export const getTaskById = (state: RootState, taskId: string) => 
    getTasks(state).find(({ id }) => id === taskId)

export const getTasksByCategory = createSelector(
    [getTasks, (_, categoryId: string) => categoryId],
    (tasks, categoryId) => {
        if (categoryId === 'all') {
            return tasks
        }
        return tasks.filter(task => task.category.id === categoryId)
    }
)

export const getTodayTasks = createSelector(
    [getTasks],
    (tasks) => {
        return tasks.filter(task => {
            try {
                return isToday(new Date(task.date))
            } catch (error) {
                return false
            }
        })
    }
)

export const getTomorrowTasks = createSelector(
    [getTasks],
    (tasks) => {
        return tasks.filter(task => {
            try {
                return isTomorrow(new Date(task.date))
            } catch (error) {
                return false
            }
        })
    }
)

export const getThisWeekTasks = createSelector(
    [getTasks],
    (tasks) => {
        return tasks.filter(task => {
            try {
                const taskDate = new Date(task.date)
                return isThisWeek(taskDate) && !isToday(taskDate) && !isTomorrow(taskDate)
            } catch (error) {
                return false
            }
        })
    }
)

export const getLaterTasks = createSelector(
    [getTasks],
    (tasks) => {
        return tasks.filter(task => {
            try {
                return !isThisWeek(new Date(task.date))
            } catch (error) {
                return false
            }
        })
    }
)

export const getFavoriteTasks = createSelector(
    [getTasks],
    (tasks) => tasks.filter(task => task.isFavorite)
)
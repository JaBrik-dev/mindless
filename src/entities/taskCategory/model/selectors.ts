import { createSelector } from '@reduxjs/toolkit'

export const getTaskCategoriesState = (state: RootState) => state.taskCategories

export const getAllTaskCategories = createSelector(
    getTaskCategoriesState,
    (state) => state.data
)

export const getTaskCategoryById = createSelector(
    [getAllTaskCategories, (_: RootState, categoryId: string) => categoryId],
    (categories, categoryId) => categories.find((category) => category.id === categoryId)
)

export const getTaskCategoriesStatus = createSelector(
    getTaskCategoriesState,
    (state) => state.status
)
import taskCategories from './taskCategoriesSlice'
import ITaskCategory from './ITaskCategory.interface'
import * as taskCategoriesSelectors from './selectors'
import { setTaskCategoriesStatus } from './taskCategoriesSlice'

export type { ITaskCategory }

export { 
    taskCategories,
    taskCategoriesSelectors,
    setTaskCategoriesStatus
}
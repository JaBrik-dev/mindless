import { ITask } from '@entities/task/model'

export function createTask(overrides: Partial<ITask> = {}): ITask {
    return {
        id: '1',
        title: 'Задача',
        description: '',
        is_favorite: false,
        is_checked: false,
        expire_date: new Date(2026, 11, 9, 18, 0).toISOString(),
        base_category: { id: 'c1', title: 'Работа', color: '#fff', icon: 'icon' },
        ...overrides,
    }
}

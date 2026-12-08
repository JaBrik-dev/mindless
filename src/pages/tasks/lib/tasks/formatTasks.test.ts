import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TaskPageCategory } from '@pages/tasks/model'

import formatTasks from './formatTasks'
import { createTask } from './testUtils'

const categories: TaskPageCategory[] = [{ id: 'all' }, { id: 'c1' }, { id: 'c2' }]
const category = (id: string) => ({ id, title: id, color: '#000', icon: 'icon' })

describe('formatTasks', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date(2026, 11, 9, 12, 0)) // Ср, 9 декабря 2026
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('возвращает пустой объект без задач', () => {
        expect(formatTasks([], categories)).toEqual({})
    })

    it('раскладывает задачи по категориям и меткам, дублируя их в "all"', () => {
        const today = createTask({
            id: 't1',
            base_category: category('c1'),
            expire_date: new Date(2026, 11, 9, 18).toISOString(),
        })
        const done = createTask({
            id: 't2',
            is_checked: true,
            base_category: category('c2'),
            expire_date: new Date(2026, 11, 10).toISOString(),
        })

        expect(formatTasks([today, done], categories)).toEqual({
            all: { Сегодня: { t1: today }, Завершенные: { t2: done } },
            c1: { Сегодня: { t1: today }, Завершенные: {} },
            c2: { Сегодня: {}, Завершенные: { t2: done } },
        })
    })

    it('пропускает категории без id', () => {
        const task = createTask({ id: 't1', base_category: category('c1') })

        const result = formatTasks([task], [{ id: 'all' }, { id: 'c1' }, {}, { id: '' }])

        expect(Object.keys(result)).toEqual(['all', 'c1'])
    })

    it('не добавляет задачу, если её категории нет в списке', () => {
        const task = createTask({ id: 't1', base_category: category('unknown') })

        expect(formatTasks([task], categories)).toEqual({
            all: { Сегодня: {} },
            c1: { Сегодня: {} },
            c2: { Сегодня: {} },
        })
    })

    it('не добавляет задачу, если нет категории "all"', () => {
        const task = createTask({ id: 't1', base_category: category('c1') })

        expect(formatTasks([task], [{ id: 'c1' }])).toEqual({ c1: { Сегодня: {} } })
    })

    it('не добавляет просроченные незавершённые задачи (без метки)', () => {
        const overdue = createTask({
            id: 't1',
            base_category: category('c1'),
            expire_date: new Date(2026, 11, 1).toISOString(),
        })

        expect(formatTasks([overdue], categories)).toEqual({ all: {}, c1: {}, c2: {} })
    })
})

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ITasks } from '@pages/tasks/model'

import toggleTaskComplete from './toggleTaskComplete'
import { createTask } from './testUtils'

describe('toggleTaskComplete', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date(2026, 11, 9, 12, 0)) // Ср, 9 декабря 2026
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    const buildTasks = (): ITasks => {
        const task = createTask({ id: 't1', expire_date: new Date(2026, 11, 10).toISOString() })
        const other = createTask({ id: 't2', expire_date: new Date(2026, 11, 10).toISOString() })

        return {
            all: { Завтра: { t1: task, t2: other } },
            c1: { Завтра: { t1: task, t2: other } },
        }
    }

    it('отмечает задачу выполненной и переносит в "Завершенные" во всех категориях', () => {
        const tasks = buildTasks()

        toggleTaskComplete(tasks, 't1')

        for (const category of ['all', 'c1']) {
            expect(tasks[category]['Завтра'].t1).toBeUndefined()
            expect(tasks[category]['Завтра'].t2).toBeDefined()
            expect(tasks[category]['Завершенные'].t1.is_checked).toBe(true)
        }
    })

    it('повторный вызов возвращает задачу в исходную метку', () => {
        const tasks = buildTasks()

        toggleTaskComplete(tasks, 't1')
        toggleTaskComplete(tasks, 't1')

        expect(tasks.all['Завершенные']).toEqual({})
        expect(tasks.all['Завтра'].t1.is_checked).toBe(false)
        expect(tasks.c1['Завтра'].t1.is_checked).toBe(false)
    })

    it('создаёт новый объект задачи, не мутируя исходный', () => {
        const tasks = buildTasks()
        const original = tasks.all['Завтра'].t1

        toggleTaskComplete(tasks, 't1')

        expect(original.is_checked).toBe(false)
        expect(tasks.all['Завершенные'].t1).not.toBe(original)
    })

    it('ничего не меняет для несуществующей задачи', () => {
        const tasks = buildTasks()
        const snapshot = structuredClone(tasks)

        toggleTaskComplete(tasks, 'unknown')

        expect(tasks).toEqual(snapshot)
    })
})

import { describe, expect, it } from 'vitest'
import { ITasks } from '@pages/tasks/model'

import findTaskById from './findTaskById'
import { createTask } from './testUtils'

describe('findTaskById', () => {
    const task = createTask({ id: 't1' })
    const other = createTask({ id: 't2' })

    const tasks: ITasks = {
        all: {
            Сегодня: { t1: task },
            Завтра: { t2: other },
        },
        c1: {
            Сегодня: { t1: task },
            Завтра: {},
        },
        c2: {
            Завтра: { t2: other },
        },
    }

    it('возвращает все категории и метки, где есть задача', () => {
        expect(findTaskById(tasks, 't1')).toEqual([
            { category: 'all', label: 'Сегодня' },
            { category: 'c1', label: 'Сегодня' },
        ])
        expect(findTaskById(tasks, 't2')).toEqual([
            { category: 'all', label: 'Завтра' },
            { category: 'c2', label: 'Завтра' },
        ])
    })

    it('возвращает пустой массив для несуществующей задачи', () => {
        expect(findTaskById(tasks, 'unknown')).toEqual([])
    })

    it('возвращает пустой массив для пустого объекта задач', () => {
        expect(findTaskById({}, 't1')).toEqual([])
    })
})

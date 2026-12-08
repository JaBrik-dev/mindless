import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { InternalAxiosRequestConfig } from 'axios'

import { backendBaseUrl } from '@shared/config'
import type { ITask } from '@entities/task/model'
import type { IHabit } from '@entities/habit/model'
import type { IHabitCategory } from '@entities/habitCategory/model'
import type { IResponse } from '@shared/model'

import { demoApiAdapter, resetDemoData } from './demoApiAdapter'

// Redux stores responses through Immer, which deep-freezes them
const deepFreeze = <T>(value: T): T => {
    if (value && typeof value === 'object') {
        Object.values(value).forEach(deepFreeze)
        Object.freeze(value)
    }
    return value
}

const call = async <T>(method: string, url: string, body?: unknown) => {
    const config = {
        method,
        url,
        baseURL: backendBaseUrl,
        data: body === undefined ? undefined : JSON.stringify(body),
        headers: {},
    } as unknown as InternalAxiosRequestConfig
    const pending = demoApiAdapter(config)
    await vi.advanceTimersByTimeAsync(500)
    const response = await pending
    return deepFreeze(response.data as IResponse<T>).data
}

describe('demoApiAdapter', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        resetDemoData()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('changes a habit count after the habits were stored', async () => {
        const habits = await call<IHabit[]>('get', 'habits')
        const habit = habits[0]

        const changed = await call<IHabit>(
            'patch',
            `habits?id=${habit.id}&number_of_injections=${habit.current_number_of_injections + 1}`
        )

        expect(changed.current_number_of_injections).toBe(habit.current_number_of_injections + 1)
        const [reloaded] = await call<IHabit[]>('get', 'habits')
        expect(reloaded.current_number_of_injections).toBe(habit.current_number_of_injections + 1)
    })

    it('creates a task after the tasks were stored', async () => {
        const tasks = await call<ITask[]>('get', '/tasks')

        const created = await call<ITask>('post', '/tasks', {
            title: 'Новая',
            description: 'Описание',
            expire_date: new Date().toISOString(),
            category_id: 'study',
        })

        expect(created.title).toBe('Новая')
        expect(created.base_category.id).toBe('study')
        expect(await call<ITask[]>('get', '/tasks')).toHaveLength(tasks.length + 1)
    })

    it('completes a task after the tasks were stored', async () => {
        const [task] = await call<ITask[]>('get', '/tasks')

        await call('patch', `/tasks?id=${task.id}&realized=true`)

        const tasks = await call<ITask[]>('get', '/tasks')
        expect(tasks.find(({ id }) => id === task.id)?.is_checked).toBe(true)
    })

    it('serves habit icons as urls and maps the chosen icon id to its url', async () => {
        const icons = await call<IHabitCategory[]>('get', 'habits/icons')
        expect(icons.length).toBeGreaterThan(0)

        const habits = await call<IHabit[]>('get', 'habits')
        const iconUrls = icons.map(({ icon }) => icon)
        habits.forEach(({ icon }) => expect(iconUrls).toContain(icon))

        const book = icons.find(({ id }) => id === 'book')!
        const created = await call<IHabit>('post', 'habits', {
            desired_number_of_injections: 3,
            icon: 'book',
            title: 'Читать',
        })
        expect(created.icon).toBe(book.icon)
        expect(created.icon).not.toBe('book')
    })
})

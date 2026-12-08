import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import getTaskCategoryLabelByDate from './getTaskCategoryByDate'

describe('getTaskCategoryLabelByDate', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date(2026, 11, 9, 12, 0)) // Ср, 9 декабря 2026
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it.each([
        { date: new Date(2026, 11, 9, 18, 0), expected: 'Сегодня', label: 'сегодня вечером' },
        { date: new Date(2026, 11, 9, 8, 0), expected: 'Сегодня', label: 'сегодня утром (уже прошло)' },
        { date: new Date(2026, 11, 10, 10, 0), expected: 'Завтра', label: 'завтра' },
        { date: new Date(2026, 11, 11, 10, 0), expected: 'На неделе', label: 'пятница этой недели' },
        { date: new Date(2026, 11, 13, 23, 0), expected: 'На неделе', label: 'воскресенье этой недели' },
        { date: new Date(2026, 11, 14, 10, 0), expected: 'Позже', label: 'понедельник следующей недели' },
        { date: new Date(2027, 5, 1), expected: 'Позже', label: 'следующий год' },
        { date: new Date(2026, 11, 8, 10, 0), expected: '', label: 'вчера (просрочено)' },
    ])('незавершённая задача, $label → "$expected"', ({ date, expected }) => {
        expect(getTaskCategoryLabelByDate(date, false)).toBe(expected)
    })

    it.each([
        new Date(2026, 11, 9, 18, 0),
        new Date(2026, 11, 10),
        new Date(2026, 11, 14),
        new Date(2026, 11, 1),
    ])('завершённая задача (%s) → "Завершенные"', (date) => {
        expect(getTaskCategoryLabelByDate(date, true)).toBe('Завершенные')
    })
})

import { describe, expect, it } from 'vitest'
import getMonthInterval from './getMonthInterval'

describe('getMonthInterval', () => {
    it.each([
        { month: new Date(2026, 11, 15, 13, 45), start: new Date(2026, 11, 1), end: new Date(2026, 11, 31), label: 'декабрь 2026' },
        { month: new Date(2026, 1, 10), start: new Date(2026, 1, 1), end: new Date(2026, 1, 28), label: 'февраль 2026' },
        { month: new Date(2028, 1, 10), start: new Date(2028, 1, 1), end: new Date(2028, 1, 29), label: 'февраль 2028 (високосный)' },
        { month: new Date(2026, 3, 30, 23, 59), start: new Date(2026, 3, 1), end: new Date(2026, 3, 30), label: 'апрель 2026' },
    ])('возвращает первый и последний день месяца: $label', ({ month, start, end }) => {
        expect(getMonthInterval(month)).toEqual({ startDate: start, endDate: end })
    })
})

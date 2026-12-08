import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import dayjs from 'dayjs'
import 'dayjs/locale/ru'

import formatDateToMonth from './formatDateToMonth'
import formatDateToYear from './formatDateToYear'

describe('calendar date formatters', () => {
    beforeAll(() => {
        dayjs.locale('ru')
    })

    afterAll(() => {
        dayjs.locale('en')
    })

    describe('formatDateToMonth', () => {
        it.each([
            { date: new Date(2026, 0, 15), expected: 'Январь' },
            { date: new Date(2026, 4, 1), expected: 'Май' },
            { date: new Date(2026, 11, 31), expected: 'Декабрь' },
        ])('возвращает название месяца с заглавной буквы: $expected', ({ date, expected }) => {
            expect(formatDateToMonth(date)).toBe(expected)
        })

        it('учитывает текущую локаль dayjs', () => {
            dayjs.locale('en')

            expect(formatDateToMonth(new Date(2026, 11, 1))).toBe('December')

            dayjs.locale('ru')
        })
    })

    describe('formatDateToYear', () => {
        it.each([
            { date: new Date(2026, 11, 31), expected: '2026' },
            { date: new Date(1999, 0, 1), expected: '1999' },
            { date: new Date(2005, 5, 5), expected: '2005' },
        ])('возвращает год $expected', ({ date, expected }) => {
            expect(formatDateToYear(date)).toBe(expected)
        })
    })
})

import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import dayjs from 'dayjs'
import 'dayjs/locale/ru'

import formatDate from './formatDate'

describe('formatDate', () => {
    beforeAll(() => {
        dayjs.locale('ru')
    })

    afterAll(() => {
        dayjs.locale('en')
    })

    it.each([
        { date: new Date(2026, 11, 7), expected: '07 декабря' },
        { date: new Date(2026, 0, 1), expected: '01 января' },
        { date: new Date(2026, 4, 25), expected: '25 мая' },
    ])('форматирует дату в "DD MMMM": $expected', ({ date, expected }) => {
        expect(formatDate(date)).toBe(expected)
    })
})

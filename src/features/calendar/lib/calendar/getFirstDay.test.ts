import { describe, expect, it } from 'vitest'
import getFirstDay from './getFirstDay'

describe('getFirstDay', () => {
    it.each([true, false])('при isWeekly = %s возвращает переданную дату без времени', (isWeekly) => {
        const month = new Date(2026, 11, 9, 14, 25, 10)

        expect(getFirstDay(isWeekly, month)).toEqual(new Date(2026, 11, 9))
    })

    it('не мутирует исходную дату', () => {
        const month = new Date(2026, 11, 9, 14, 25, 10)
        const time = month.getTime()

        getFirstDay(true, month)

        expect(month.getTime()).toBe(time)
    })
})

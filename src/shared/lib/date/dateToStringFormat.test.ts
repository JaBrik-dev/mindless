import { describe, expect, it } from 'vitest'
import dateToStringFormat from './dateToStringFormat'

describe('dateToStringFormat', () => {
    it('возвращает дату в формате ISO (UTC)', () => {
        const date = new Date(Date.UTC(2026, 11, 7, 15, 30, 45, 500))

        expect(dateToStringFormat(date)).toBe('2026-12-07T15:30:45.500Z')
    })

    it('бросает ошибку для невалидной даты', () => {
        expect(() => dateToStringFormat(new Date('invalid'))).toThrow(RangeError)
    })
})

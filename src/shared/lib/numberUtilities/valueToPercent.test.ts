import { describe, expect, it } from 'vitest'
import valueToPercent from './valueToPercent'

describe('valueToPercent', () => {
    it.each([
        { value: 50, max: 100, expected: 50 },
        { value: 1, max: 4, expected: 25 },
        { value: 0, max: 10, expected: 0 },
        { value: 10, max: 10, expected: 100 },
        { value: 15, max: 10, expected: 150 },
        { value: -5, max: 10, expected: -50 },
    ])('$value из $max → $expected%', ({ value, max, expected }) => {
        expect(valueToPercent(value, max)).toBe(expected)
    })

    it('возвращает дробный процент', () => {
        expect(valueToPercent(1, 3)).toBeCloseTo(33.333, 3)
    })

    it('при max = 0 возвращает Infinity / NaN', () => {
        expect(valueToPercent(5, 0)).toBe(Infinity)
        expect(valueToPercent(0, 0)).toBeNaN()
    })
})

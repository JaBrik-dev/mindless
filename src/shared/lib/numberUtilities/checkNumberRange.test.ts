import { describe, expect, it } from 'vitest'
import checkNumberRange from './checkNumberRange'

describe('checkNumberRange', () => {
    it.each([
        { value: 5, min: 0, max: 10, expected: true },
        { value: 0, min: 0, max: 10, expected: true },
        { value: 10, min: 0, max: 10, expected: true },
        { value: -1, min: 0, max: 10, expected: false },
        { value: 11, min: 0, max: 10, expected: false },
        { value: -5, min: -10, max: -1, expected: true },
        { value: 0.5, min: 0, max: 1, expected: true },
        { value: 5, min: 5, max: 5, expected: true },
        { value: 5, min: 10, max: 0, expected: false },
        { value: NaN, min: 0, max: 10, expected: false },
    ])('value = $value в диапазоне [$min, $max] → $expected', ({ value, min, max, expected }) => {
        expect(checkNumberRange(value, min, max)).toBe(expected)
    })
})

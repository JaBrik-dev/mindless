import { describe, expect, it } from 'vitest'
import formatTime from './formatTime'

describe('formatTime', () => {
    it.each(['', '   ', 'abc', '--'])("возвращает пустую строку для '%s'", (value) => {
        expect(formatTime(value)).toBe('')
    })

    describe('ввод с двоеточием', () => {
        it.each([
            { value: '12:30', expected: '12:30' },
            { value: '9:5', expected: '09:05' },
            { value: '00:00', expected: '00:00' },
            { value: '23:59', expected: '23:59' },
            { value: '25:30', expected: '23:30' },
            { value: '12:75', expected: '12:59' },
            { value: '99:99', expected: '23:59' },
            { value: '12:', expected: '12:00' },
            { value: ':45', expected: '00:45' },
            { value: 'ab:cd', expected: '00:00' },
            { value: '10:20:30', expected: '10:20' },
        ])("'$value' → '$expected'", ({ value, expected }) => {
            expect(formatTime(value)).toBe(expected)
        })
    })

    describe('ввод только цифрами', () => {
        it.each([
            { value: '1230', expected: '12:30' },
            { value: '0930', expected: '09:30' },
            { value: '9', expected: '09:00' },
            { value: '12', expected: '12:00' },
            { value: '123', expected: '12:03' },
            { value: '930', expected: '23:00' },
            { value: '2599', expected: '23:59' },
            { value: '123456', expected: '12:34' },
            { value: '12-30', expected: '12:30' },
            { value: 'a1b2c3d0', expected: '12:30' },
        ])("'$value' → '$expected'", ({ value, expected }) => {
            expect(formatTime(value)).toBe(expected)
        })
    })
})

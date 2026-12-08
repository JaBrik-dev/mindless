import { describe, expect, it } from 'vitest'
import firstLetterToUppercase from './firstLetterToUppercase'

describe('firstLetterToUppercase', () => {
    it.each([
        { value: 'hello', expected: 'Hello' },
        { value: 'декабрь', expected: 'Декабрь' },
        { value: 'Hello', expected: 'Hello' },
        { value: 'hELLO', expected: 'HELLO' },
        { value: 'a', expected: 'A' },
        { value: '', expected: '' },
        { value: '1abc', expected: '1abc' },
        { value: ' hello', expected: ' hello' },
    ])("'$value' → '$expected'", ({ value, expected }) => {
        expect(firstLetterToUppercase(value)).toBe(expected)
    })
})

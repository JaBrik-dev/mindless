import { describe, expect, it } from 'vitest'
import isKeyInObject from './isKeyInObject'

describe('isKeyInObject', () => {
    const target = { foo: 1, bar: undefined, 1: 'one' }

    it('возвращает true для существующего строкового ключа', () => {
        expect(isKeyInObject('foo', target)).toBe(true)
        expect(isKeyInObject('bar', target)).toBe(true)
        expect(isKeyInObject('1', target)).toBe(true)
    })

    it('возвращает false для отсутствующего ключа', () => {
        expect(isKeyInObject('baz', target)).toBe(false)
    })

    it('возвращает false для нестроковых значений', () => {
        expect(isKeyInObject(1, target)).toBe(false)
        expect(isKeyInObject(null, target)).toBe(false)
        expect(isKeyInObject(undefined, target)).toBe(false)
        expect(isKeyInObject({}, target)).toBe(false)
    })

    it('учитывает ключи из цепочки прототипов', () => {
        expect(isKeyInObject('toString', target)).toBe(true)
    })
})

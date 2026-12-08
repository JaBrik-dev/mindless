import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import intervalToApiString from './intervalToApiString'

const iso = (y: number, m: number, d: number) => new Date(y, m, d).toISOString()

describe('intervalToApiString', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date(2026, 11, 7, 15, 30)) // Пн, 7 декабря 2026
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('возвращает пустую строку без интервала', () => {
        expect(intervalToApiString()).toBe('')
    })

    it('формирует строку из начала и конца интервала, обнуляя время', () => {
        const result = intervalToApiString({
            startDate: new Date(2026, 10, 3, 10, 15),
            endDate: new Date(2026, 10, 20, 22, 0),
        })

        expect(result).toBe(`?start=${iso(2026, 10, 3)}&end=${iso(2026, 10, 20)}`)
    })

    it('подставляет текущую дату вместо отсутствующих границ', () => {
        expect(intervalToApiString({})).toBe(`?start=${iso(2026, 11, 7)}&end=${iso(2026, 11, 7)}`)
        expect(intervalToApiString({ startDate: new Date(2026, 11, 1) })).toBe(
            `?start=${iso(2026, 11, 1)}&end=${iso(2026, 11, 7)}`
        )
        expect(intervalToApiString({ endDate: new Date(2026, 11, 20) })).toBe(
            `?start=${iso(2026, 11, 7)}&end=${iso(2026, 11, 20)}`
        )
    })

    it('с monthlyByDefault без интервала возвращает текущий месяц', () => {
        expect(intervalToApiString(undefined, { monthlyByDefault: true })).toBe(
            `?start=${iso(2026, 11, 1)}&end=${iso(2026, 11, 31)}`
        )
    })

    it('с monthlyByDefault заполняет только отсутствующие границы', () => {
        expect(
            intervalToApiString({ startDate: new Date(2026, 11, 5, 8) }, { monthlyByDefault: true })
        ).toBe(`?start=${iso(2026, 11, 5)}&end=${iso(2026, 11, 31)}`)

        expect(
            intervalToApiString({ endDate: new Date(2026, 11, 10, 8) }, { monthlyByDefault: true })
        ).toBe(`?start=${iso(2026, 11, 1)}&end=${iso(2026, 11, 10)}`)
    })

    it('с monthlyByDefault: false ведёт себя как без опций', () => {
        expect(intervalToApiString(undefined, { monthlyByDefault: false })).toBe('')
    })
})

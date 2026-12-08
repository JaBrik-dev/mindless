import { describe, expect, it } from "vitest";
import resetHours from "./resetHours";



describe("resetHours", () => {
    it.each([
        { date: new Date(2026, 11, 7, 15, 30, 45, 500), expected: new Date(2026, 11, 7), label: '7 декабря 2026, 15:30:45.500' },
        { date: new Date(2026, 0, 1, 0, 0, 0, 0), expected: new Date(2026, 0, 1), label: '1 января 2026, полночь' },
        { date: new Date(2026, 5, 15, 23, 59, 59, 999), expected: new Date(2026, 5, 15), label: '15 июня 2026, 23:59:59.999' }
    ])('возвращает дату $label, без времени', ({date, expected}) => {
        expect(resetHours(date)).toEqual(expected)
    })

    it("не мутирует исходную дату и возвращает новый объект", () => {
        const originalDate = new Date(2026, 11, 7, 15, 30, 45, 500)
        const originalDateTime = originalDate.getTime()

        const result = resetHours(originalDate)

        expect(result).not.toBe(originalDate)
        expect(originalDate.getTime()).toBe(originalDateTime)
    })
})
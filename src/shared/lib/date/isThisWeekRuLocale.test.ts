import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import isThisWeekRuLocale from "./isThisWeekRuLocale";

describe("isThisWeekRuLocale", () => {
    beforeEach(() => {
        vi.useFakeTimers()

        vi.setSystemTime(new Date(2026, 11, 6, 12, 0, 0)) // Вс, 6 декабря 2026
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it("следующий понедельник - не соответствует текущей неделе", () => {
        expect(isThisWeekRuLocale(new Date(2026, 11, 7, 12, 0, 0))).toBe(false) // Пн, 7 декабря 2026
    }) 

    it("предыдущий понедельник - текущая неделя", () => {
        expect(isThisWeekRuLocale(new Date(2026, 10, 30, 12, 0, 0))).toBe(true) // Пн, 30 ноября 2026
    })

    it("понедельник той же даты, другого года - не соответствует текущей неделе", () => {
        expect(isThisWeekRuLocale(new Date(2020, 10, 30, 12, 0, 0))).toBe(false) // Пн, 30 ноября 2026
    })

    it("предыдущее воскресенье - не соответствует текущей неделе", () => {
        expect(isThisWeekRuLocale(new Date(2026, 10, 29, 12, 0, 0))).toBe(false) // Вс, 29 ноября 2026
    })

    it("сегодня - текущая неделя", () => {
        expect(isThisWeekRuLocale(new Date(2026, 11, 6, 12, 0, 0))).toBe(true) // Вс, 6 декабря 2026
    })
})
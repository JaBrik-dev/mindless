import { describe, expect, it } from "vitest";
import getGradientFromColors from "./getGradientFromColors";

describe("getGradientFromColors", () => {
    it.each([
        { colors: ["blue", "green"], expected: "blue 0%, green 100%" },
        { colors: ["blue", "green", "purple"], expected: "blue 0%, green 50%, purple 100%" },
        { colors: ["blue", "green", "purple", "yellow"], expected: "blue 0%, green 33.33333333333333%, purple 66.66666666666666%, yellow 100%" },
    ])("при заданном colors = $colors, возвращает '$expected'", ({colors, expected}) => {
        expect(getGradientFromColors(colors)).toBe(expected)
    })

    it("возвращает единственный цвет без процентов", () => {
        const colors = ['red']

        expect(getGradientFromColors(colors)).toBe("red")
    })

    it("возвращает пустую строку для пустого массива", () => {
        const colors: string[] = []

        expect(getGradientFromColors(colors)).toBe("")
    })
});
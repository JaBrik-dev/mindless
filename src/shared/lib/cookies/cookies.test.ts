import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import Cookies from 'js-cookie'

import getCookiesItem from './getCookiesItem'
import setCookiesItem from './setCookiesItem'
import clearCookies from './clearCookies'
import resetCookiesAndReload from './resetCookiesAndReload'

vi.mock('js-cookie', () => ({
    default: {
        get: vi.fn(),
        set: vi.fn(),
        remove: vi.fn(),
    },
}))

// Cookies.get перегружен, поэтому приводим к простому моку
const cookiesGet = Cookies.get as unknown as ReturnType<typeof vi.fn>

describe('cookies', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    describe('getCookiesItem', () => {
        it('возвращает значение cookie', () => {
            cookiesGet.mockReturnValue('token-value')

            expect(getCookiesItem('token')).toBe('token-value')
            expect(Cookies.get).toHaveBeenCalledWith('token')
        })

        it('возвращает null, если cookie нет', () => {
            cookiesGet.mockReturnValue(undefined)

            expect(getCookiesItem('token')).toBeNull()
        })

        it('возвращает null для пустой строки', () => {
            cookiesGet.mockReturnValue('')

            expect(getCookiesItem('token')).toBeNull()
        })
    })

    describe('setCookiesItem', () => {
        it('устанавливает cookie и возвращает результат Cookies.set', () => {
            vi.mocked(Cookies.set).mockReturnValue('token=value')

            expect(setCookiesItem('token', 'value')).toBe('token=value')
            expect(Cookies.set).toHaveBeenCalledWith('token', 'value')
        })
    })

    describe('clearCookies', () => {
        it('удаляет все cookie', () => {
            cookiesGet.mockReturnValue({ token: 'a', refresh: 'b' })

            clearCookies()

            expect(Cookies.remove).toHaveBeenCalledTimes(2)
            expect(Cookies.remove).toHaveBeenCalledWith('token')
            expect(Cookies.remove).toHaveBeenCalledWith('refresh')
        })

        it('ничего не удаляет, если cookie нет', () => {
            cookiesGet.mockReturnValue({})

            clearCookies()

            expect(Cookies.remove).not.toHaveBeenCalled()
        })
    })

    describe('resetCookiesAndReload', () => {
        const reload = vi.fn()

        beforeEach(() => {
            vi.stubGlobal('window', { location: { reload } })
        })

        afterEach(() => {
            vi.unstubAllGlobals()
        })

        it('очищает cookie и перезагружает страницу', () => {
            cookiesGet.mockReturnValue({ token: 'a' })

            resetCookiesAndReload()

            expect(Cookies.remove).toHaveBeenCalledWith('token')
            expect(reload).toHaveBeenCalledTimes(1)
        })
    })
})

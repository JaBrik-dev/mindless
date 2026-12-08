import { describe, expect, it, vi } from 'vitest'
import { showToastError } from '../appToast'
import errorHandler from './errorHandler'

vi.mock('../appToast', () => ({
    showToastError: vi.fn(),
}))

describe('errorHandler', () => {
    it('показывает сообщение ошибки в тосте', () => {
        errorHandler({ status: 'error', message: 'Ошибка сервера', errors: null })

        expect(showToastError).toHaveBeenCalledWith('Ошибка сервера')
    })
})

import { describe, expect, it, vi } from 'vitest'
import { toast } from 'react-toastify'
import showToastError from './showToastError'

vi.mock('react-toastify', () => ({
    toast: { error: vi.fn() },
}))

describe('showToastError', () => {
    it('показывает тост с ошибкой', () => {
        showToastError('Что-то пошло не так')

        expect(toast.error).toHaveBeenCalledWith('Что-то пошло не так')
    })
})

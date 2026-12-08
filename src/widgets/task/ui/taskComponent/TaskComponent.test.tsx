import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import TaskComponent from './TaskComponent'
import { ITask } from '@entities/task/model'
import { dateToStringFormat } from '@shared/lib/date'
import AddIcon from '@assets/icons/add-icon.svg'
import { resetHours } from '@shared/lib/hours'

beforeEach(() => {
    vi.clearAllMocks()
})

const baseTask: ITask = {
    id: "1",
    expire_date: dateToStringFormat(resetHours(new Date())),
    title: "title",
    description: "description",
    is_favorite: false,
    is_checked: false,
    base_category: {
        id: "1",
        title: "category title",
        color: "red",
        icon: AddIcon
    }
}

const mockDispatch = vi.fn()

vi.mock('@shared/lib/appHooks', () => ({
  useAppDispatch: () => mockDispatch,
}))

const mockSetFavoriteTask = vi.fn((payload) => ({ type: 'setFavoriteTask', payload }))

vi.mock('@entities/task/api', () => ({
  setFavoriteTask: (payload: unknown) => mockSetFavoriteTask(payload),
}))

const renderTask = (taskOverrides: Partial<ITask> = {}) => {
  const handleDestroy = vi.fn()

  const task = { ...baseTask, ...taskOverrides }

  const utils = render(
    <TaskComponent task={task} handleDestroy={handleDestroy} />
  )

  return { ...utils, handleDestroy, task }
}

describe("TaskComponent", () => {
    it("все важные элементы рендерятся: дата, title, description, 2 чекбокса", () => {
        renderTask()

        expect(screen.getByText("00:00")).toBeInTheDocument()
        expect(screen.getByText("title")).toBeInTheDocument()
        expect(screen.getByText("description")).toBeInTheDocument()
        expect(screen.getByRole('checkbox', { name: 'favorite-checkbox' })).toBeInTheDocument()
        expect(screen.getByRole('checkbox', { name: 'task-complete-checkbox' })).toBeInTheDocument()
        expect(screen.getAllByRole('checkbox')).toHaveLength(2)
    })

    describe("чекбоксы", () => {
        it.each([
            {is_checked: false, is_favorite: true},
            {is_checked: true, is_favorite: false},
            {is_checked: true, is_favorite: true},
            {is_checked: false, is_favorite: false},
        ])('favorite-checkbox $is_favorite, task-complete-checkbox $is_checked', (taskOverride) => {
            renderTask(taskOverride)

            const {is_favorite, is_checked} = taskOverride

            const favorite = screen.getByRole<HTMLInputElement>('checkbox', {
                name: 'favorite-checkbox',
            })
            const complete = screen.getByRole<HTMLInputElement>('checkbox', {
                name: 'task-complete-checkbox',
            })

            expect(complete.checked).toBe(is_checked)
            expect(favorite.checked).toBe(is_favorite)
        })
    })
    
    describe("даты", () => {
        const TODAY = new Date(2026, 11, 8, 12, 0, 0) // Вт, 8 декабря 2026

        beforeEach(() => {
            vi.useFakeTimers()

            vi.setSystemTime(TODAY)
        })

        afterEach(() => {
            vi.useRealTimers()
        })

        it.each([
            {label: "сегодня", date: dateToStringFormat(TODAY), expected: "12:00"},
            {label: "завтра", date: dateToStringFormat(new Date(2026, 11, 9, 12, 0)), expected: "12:00"},
            {label: "послезавтра", date: dateToStringFormat(new Date(2026, 11, 10, 12, 0)), expected: "10.12"},
            {label: "вчера", date: dateToStringFormat(new Date(2026, 11, 7, 12, 0)), expected: "07.12"},
            {label: "очень старая дата", date: dateToStringFormat(new Date(0, 0, 0, 0)), expected: "31.12"},
        ])("$label -> $expected", ({date, expected}) => {
            renderTask({expire_date: date})

            expect(screen.getByText(expected)).toBeInTheDocument()
        })
    })
    
    describe("пользовательские сценарии", () => {
        it("добавление в избранное", async () => {
            const user = userEvent.setup()

            renderTask()

            await user.click(screen.getByRole('checkbox', { name: 'favorite-checkbox' }))

            expect(screen.getByRole('checkbox', { name: 'favorite-checkbox' })).toBeChecked()
            expect(mockSetFavoriteTask).toHaveBeenCalledWith({ taskId: '1', isFavorite: true })
            expect(mockDispatch).toHaveBeenCalledTimes(1)
        })

        it("удаление из избранного", async () => {
            const user = userEvent.setup()

            renderTask({is_favorite: true})

            await user.click(screen.getByRole('checkbox', { name: 'favorite-checkbox' }))

            expect(screen.getByRole('checkbox', { name: 'favorite-checkbox' })).not.toBeChecked()
            expect(mockSetFavoriteTask).toHaveBeenCalledWith({ taskId: '1', isFavorite: false })
            expect(mockDispatch).toHaveBeenCalledTimes(1)
        })

        it("завершение задачи", async () => {
            const user = userEvent.setup()

            const {handleDestroy} = renderTask()

            await user.click(screen.getByRole('checkbox', { name: 'task-complete-checkbox' }))

            expect(handleDestroy).toHaveBeenCalledTimes(1)
            expect(handleDestroy).toHaveBeenCalledWith("1", true)
            expect(screen.getByRole('checkbox', { name: 'task-complete-checkbox' })).toBeChecked()
            expect(screen.getByRole('checkbox', { name: 'task-complete-checkbox' })).toBeDisabled()
        })

        it("отмена завершения задачи", async () => {
            const user = userEvent.setup()

            const {handleDestroy} = renderTask({is_checked: true})

            await user.click(screen.getByRole('checkbox', { name: 'task-complete-checkbox' }))

            expect(handleDestroy).toHaveBeenCalledTimes(1)
            expect(handleDestroy).toHaveBeenCalledWith("1", false)
            expect(screen.getByRole('checkbox', { name: 'task-complete-checkbox' })).not.toBeChecked()
            expect(screen.getByRole('checkbox', { name: 'task-complete-checkbox' })).toBeDisabled()
        })

        describe("таймер тесты", () => {
            beforeEach(() => {
                vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] })
            })

            afterEach(() => {
                vi.useRealTimers()
            })

            it("авто отмена завершения задачи", () => {
                const {handleDestroy} = renderTask()

                fireEvent.click(screen.getByRole('checkbox', { name: 'task-complete-checkbox' }))

                expect(handleDestroy).toHaveBeenCalledTimes(1)
                expect(handleDestroy).toHaveBeenCalledWith("1", true)
                expect(screen.getByRole('checkbox', { name: 'task-complete-checkbox' })).toBeChecked()
                expect(screen.getByRole('checkbox', { name: 'task-complete-checkbox' })).toBeDisabled()

                act(() => {
                    vi.advanceTimersByTime(999)
                })

                expect(screen.getByRole('checkbox', { name: 'task-complete-checkbox' })).toBeChecked()
                expect(screen.getByRole('checkbox', { name: 'task-complete-checkbox' })).toBeDisabled()

                act(() => {
                    vi.advanceTimersByTime(1)
                })

                expect(handleDestroy).toHaveBeenCalledTimes(1)
                expect(screen.getByRole('checkbox', { name: 'task-complete-checkbox' })).not.toBeChecked()
                expect(screen.getByRole('checkbox', { name: 'task-complete-checkbox' })).not.toBeDisabled()
            })
        })
    })
    
})
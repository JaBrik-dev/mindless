import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Очищаем виртуальный DOM после каждого теста, чтобы компоненты не копились на странице
afterEach(() => {
  cleanup()
})
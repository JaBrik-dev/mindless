import { backendBaseUrl } from '@shared/config'
import {
    getLocalStorageItem,
    resetLocalStorageAndReload,
} from '@shared/lib/localStorage'

import axios from 'axios'

const baseApiInstance = axios.create({
    baseURL: backendBaseUrl,
})

baseApiInstance.interceptors.request.use((config) => {
    config.headers.Authorization = `Bearer ${getLocalStorageItem('token')}`
    return config
})

baseApiInstance.interceptors.response.use(
    // в случае валидного accessToken ничего не делаем:
    (config) => {
        return config
    },
    // в случае просроченного accessToken пытаемся его обновить:
    async (error) => {
        // предотвращаем зацикленный запрос, добавляя свойство _isRetry
        const originalRequest = { ...error.config }
        originalRequest._isRetry = true
        if (
            // проверим, что ошибка именно из-за невалидного accessToken
            error.response.status === 401 &&
            error.response.data.error === 'bad_request' &&
            error.response.data.error &&
            error.config &&
            !error.config._isRetry
        ) {
            try {
                // const resp = await baseApiInstance.get('/auth/refresh_token')
                const refreshToken = getLocalStorageItem('refresh')

                if (typeof refreshToken === 'string') {
                    localStorage.setItem('token', refreshToken)
                }

                return baseApiInstance.request(originalRequest)
            } catch (error: unknown) {
                if (error instanceof Error) {
                    throw new Error(error.message)
                }
            }
        } else if (
            error.response.status === 400 &&
            error.response.data.error === 'bad_request' &&
            error.response.data.error &&
            error.config
        ) {
            resetLocalStorageAndReload()
        }

        throw error
    }
)

export default baseApiInstance

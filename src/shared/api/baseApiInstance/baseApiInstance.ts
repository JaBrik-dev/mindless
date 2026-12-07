import { backendBaseUrl } from '@shared/config'
import { errorHandler } from '@shared/lib/error'
import { getCookiesItem, resetCookiesAndReload } from '@shared/lib/cookies'
import { IResponseError } from '@shared/model'

import axios, { AxiosError } from 'axios'
import { demoApiAdapter } from '../demoApiAdapter'

const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true'

const baseApiInstance = axios.create({
    baseURL: backendBaseUrl,
    ...(isDemoMode ? { adapter: demoApiAdapter } : {}),
})

baseApiInstance.interceptors.request.use((config) => {
    config.headers.Authorization = `Bearer ${getCookiesItem('token')}`
    return config
})

baseApiInstance.interceptors.response.use(
    // в случае валидного accessToken ничего не делаем:
    (config) => {
        return config
    },
    // в случае просроченного accessToken пытаемся его обновить:
    async (
        error: AxiosError<IResponseError> & { config: { _isRetry: boolean } }
    ) => {
        const originalRequest = { ...error.config }

        originalRequest._isRetry = true

        if (
            // проверим, что ошибка именно из-за невалидного accessToken
            error.response?.status === 401 &&
            error.config &&
            !error.config._isRetry
        ) {
            try {
                // const resp = await baseApiInstance.get('/auth/refresh_token')
                const refreshToken = getCookiesItem('refresh')

                if (typeof refreshToken === 'string') {
                    localStorage.setItem('token', refreshToken)
                }

                return baseApiInstance.request(originalRequest)
            } catch (error: unknown) {
                if (error instanceof AxiosError) {
                    throw error
                }
            }
        } else if (error.config && error.response?.status === 401) {
            resetCookiesAndReload()
        }

        if (error.response) {
            errorHandler(error.response.data)
        }

        throw error
    }
)

export default baseApiInstance

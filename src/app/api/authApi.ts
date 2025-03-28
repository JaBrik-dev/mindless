import { baseApiInstance } from '@shared/api'
import { IResponse } from '@shared/model'

const _api = baseApiInstance

interface IAuthData {
    access_token: string
    refresh_token: string
}

interface IAuthSendData {
    data: string
    userId: string
}

export async function auth(initData: IAuthSendData) {
    const response = await _api.post<IResponse<IAuthData>>(
        '/authorization',
        initData
    )
    return response.data

    // return { token: 'token', refresh_token: 'refresh' }
}

import { baseApiInstance } from '@shared/api'

const _api = baseApiInstance

export async function auth(initData: string) {
    // const response = await _api.get('auth')
    // return response.data

    return { token: 'token', refresh_token: 'refresh' }
}

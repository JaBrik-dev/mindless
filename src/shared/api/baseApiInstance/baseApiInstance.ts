import { backendBaseUrl } from '@shared/config'

import axios from 'axios'

const baseApiInstance = axios.create({
    baseURL: backendBaseUrl,
})

export default baseApiInstance

import { baseApiInstance } from '@shared/api'

import { habitsPath } from '@entities/habit/@x/habitCategory'

import { IHabitCategory } from '../model'
import { IResponse } from '@shared/model'
// import { IResponse } from '@shared/model'

const _api = baseApiInstance

export async function fetchHabitIcons() {
    const response = await _api.get<IResponse<IHabitCategory[]>>(
        `${habitsPath}/icons`
    )

    return response.data
}

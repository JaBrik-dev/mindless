import { emotionsPath } from '@entities/emotion/config'

import { baseApiInstance } from '@shared/api'
import { IResponse } from '@shared/model'
import { ITrackEmotion } from '../model'
import { dateToStringFormat } from '@shared/lib/date'

const _api = baseApiInstance

export async function trackEmotion({
    date,
    moodId,
    categoryId,
    emotionsIds,
}: ITrackEmotion) {
    const response = await _api.post<IResponse<null>>(
        `${emotionsPath}/history`,
        {
            date: dateToStringFormat(date),
            mood_id: moodId,
            base_category_id: categoryId,
            emotion_ids: emotionsIds,
        }
    )
    return response.data
}

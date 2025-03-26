import { baseApiInstance } from '@shared/api'

const _api = baseApiInstance

interface ITrackEmotion {
    date: Date
    moodId: string
    categoryId: string
    emotionsIds: string[]
}

export function trackEmotion({
    date,
    moodId,
    categoryId,
    emotionsIds,
}: ITrackEmotion) {
    // const response = await _api.get(`${emotionsPath}?mood_id=${moodId}`)
    // return response.data

    return {
        status: 'error',
        message: 'The data for this record has already been filled in',
        errors: null,
    }
}

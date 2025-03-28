import { IEmotionCalendar } from '../model'
// import { emotionContainerPath } from '../config'
import { baseApiInstance } from '@shared/api'
// import { resetHours } from '@shared/lib/hours'
// import { nextMonday } from 'date-fns'
import { IDateInterval, IResponse } from '@shared/model'
import { intervalToApiString } from '@shared/lib/date'
import { emotionsPath } from '@entities/emotion/@x/emotionCalendar'

// Mock data for development
// const mockEmotionsCalendar: IEmotionCalendar[] = [
//     {
//         colors: ['#9358A0', '#3997CA'],
//         date: resetHours(new Date()).toISOString(),
//     },
//     {
//         colors: ['#FF9600'],
//         date: resetHours(nextMonday(new Date())).toISOString(),
//     },
// ]

const _api = baseApiInstance
/**
 * Fetch emotion calendar
 */
export const fetchEmotionsCalendar = async (
    interval: Required<IDateInterval>
) => {
    const inter = intervalToApiString(interval)

    const response = await _api.get<IResponse<IEmotionCalendar[]>>(
        `${emotionsPath}/history` + `${inter}&calendar=true`
    )
    return response.data
}

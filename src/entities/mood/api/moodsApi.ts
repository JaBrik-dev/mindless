import { baseApiInstance } from '@shared/api'
import { IMood, IMoodTrack } from '../model'

// import goodIcon from '@assets/icons/moods/good.svg'
// import terribleIcon from '@assets/icons/moods/terrible.svg'
// import sadIcon from '@assets/icons/moods/sad.svg'
// import normalIcon from '@assets/icons/moods/normal.svg'
import { IDateInterval, IResponse } from '@shared/model'
import { moodsPath } from '../config'
import { endOfMonth, startOfMonth } from 'date-fns'
import { dateToStringFormat } from '@shared/lib/date'

const api = baseApiInstance

export const fetchMoods = async () => {
    const response = await api.get<IResponse<IMood[]>>(
        `${moodsPath}/mood/categories`
    )
    return response.data

    // Mock implementation
    // const moods: IMood[] = [
    //     {
    //         id: 'good',
    //         name: 'Отличное',
    //         color: '#E98900',
    //         icon: goodIcon,
    //     },
    //     {
    //         id: 'normal',
    //         name: 'Хорошее',
    //         color: '#FED101',
    //         icon: normalIcon,
    //     },
    //     {
    //         id: 'sad',
    //         name: 'Грустное',
    //         color: '#3997CA',
    //         icon: sadIcon,
    //     },
    //     {
    //         id: 'terrible',
    //         name: 'Ужасное',
    //         color: '#9358A0',
    //         icon: terribleIcon,
    //     },
    // ]

    // return moods
}

export const fetchMoodHistory = async (interval?: IDateInterval) => {
    const currDate = new Date()

    const response = await api.get<IResponse<IMoodTrack[]>>(
        `${moodsPath}/statistic?start=${dateToStringFormat(
            interval?.startDate ?? startOfMonth(currDate)
        )}&end=${dateToStringFormat(interval?.endDate ?? endOfMonth(currDate))}`
    )
    return response.data

    // Mock implementation with some sample mood tracking history
    // const moodHistory: IMoodTrack[] = [
    //     {
    //         percents: 80,
    //         color: '#3997CA',
    //         id: 'sad',
    //         name: 'Грустное',
    //     },
    //     {
    //         percents: 100,
    //         color: '#FED101',
    //         id: 'normal',
    //         name: 'Хорошее',
    //     },
    //     {
    //         percents: 50,
    //         color: '#E98900',
    //         id: 'good',
    //         name: 'Отличное',
    //     },
    //     {
    //         percents: 40,
    //         color: '#9358A0',
    //         id: 'terrible',
    //         name: 'Ужасное',
    //     },
    // ]

    // return moodHistory
}

import { baseApiInstance } from '@shared/api'
import { IMood, IMoods } from '../model'

import goodIcon from '@assets/icons/moods/good.svg'
import terribleIcon from '@assets/icons/moods/terrible.svg'
import sadIcon from '@assets/icons/moods/sad.svg'
import normalIcon from '@assets/icons/moods/normal.svg'

const api = baseApiInstance

export const fetchMoods = async () => {
    // const response = await api.get<IMood[]>(`${moodsPath}`)
    // return response.data

    // Mock implementation
    const moods: IMood[] = [
        {
            id: 'good',
            name: 'Отличное',
            color: '#E98900',
            icon: goodIcon,
        },
        {
            id: 'normal',
            name: 'Хорошее',
            color: '#FED101',
            icon: normalIcon,
        },
        {
            id: 'sad',
            name: 'Грустное',
            color: '#3997CA',
            icon: sadIcon,
        },
        {
            id: 'terrible',
            name: 'Ужасное',
            color: '#9358A0',
            icon: terribleIcon,
        },
    ]

    return moods
}

export const fetchMoodHistory = async () => {
    // const response = await api.get<IMoodRecord[]>(`${moodsPath}/history`)
    // return response.data

    // Mock implementation with some sample mood tracking history

    const moodHistory: IMoods = {
        sad: {
            percents: 20,
            color: '#3997CA',
            id: 'normal',
            name: 'Грустное',
        },
        good: {
            percents: 40,
            color: '#FED101',
            id: 'normal',
            name: 'Отличное',
        },
        normal: {
            percents: 50,
            color: '#E98900',
            id: 'normal',
            name: 'Нормальное',
        },
        terrible: {
            percents: 100,
            color: '#9358A0',
            id: 'normal',
            name: 'Ужасное',
        },
    }

    return moodHistory
}

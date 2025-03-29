import { IEmotionContainer } from '../model'
import { emotionContainerPath } from '../config'
import { baseApiInstance } from '@shared/api'
import { IDateInterval, IResponse } from '@shared/model'
import { endOfMonth, endOfWeek, startOfMonth, startOfWeek } from 'date-fns'
import { tasksCategoriesPath } from '@entities/taskCategory/@x/emotionContainer'
import { dateToStringFormat } from '@shared/lib/date'

const _api = baseApiInstance

// Mock data for development
// const mockEmotionContainers: IEmotionContainer[] = [
//     {
//         id: '1',
//         title: 'Работа',
//         value: 100,
//         colors: ['#FF9600', '#FED101', '#9358A0'],
//     },
//     {
//         id: '2',
//         title: 'Дом',
//         value: 100,
//         colors: ['#FF9600', '#FED101', '#9358A0'],
//     },
//     {
//         id: '3',
//         title: 'Спорт',
//         value: 100,
//         colors: ['#FF9600', '#FED101', '#9358A0'],
//     },
// ]

// Mock containers with categories
// const mockCategorizedContainers = {
//     work: [
//         {
//             id: '5',
//             label: 'Productivity',
//             value: 65,
//             colors: ['#9370DB', '#4B0082'],
//         },
//         {
//             id: '6',
//             label: 'Creativity',
//             value: 75,
//             colors: ['#FF69B4', '#C71585'],
//         },
//     ],
//     personal: [
//         {
//             id: '7',
//             label: 'Happiness',
//             value: 85,
//             colors: ['#FFFF00', '#FFD700'],
//         },
//         {
//             id: '8',
//             label: 'Relaxation',
//             value: 55,
//             colors: ['#00FFFF', '#008B8B'],
//         },
//     ],
// }

// Mock weekly data
const mockWeeklyContainers = {
    monday: [
        { id: '9', label: 'Energy', value: 70, colors: ['#FF6347', '#8B0000'] },
        { id: '10', label: 'Focus', value: 65, colors: ['#00FA9A', '#006400'] },
    ],
    wednesday: [
        {
            id: '11',
            label: 'Energy',
            value: 55,
            colors: ['#FF6347', '#8B0000'],
        },
        { id: '12', label: 'Focus', value: 80, colors: ['#00FA9A', '#006400'] },
    ],
    friday: [
        {
            id: '13',
            label: 'Energy',
            value: 40,
            colors: ['#FF6347', '#8B0000'],
        },
        { id: '14', label: 'Focus', value: 90, colors: ['#00FA9A', '#006400'] },
    ],
}

/**
 * Fetch all emotion containers
 */
export const fetchEmotionContainers = async (interval?: IDateInterval) => {
    const inter = interval
        ? `?start=${dateToStringFormat(
              interval?.startDate ?? new Date()
          )}&end=${dateToStringFormat(interval?.endDate ?? new Date())}`
        : ''

    const response = await _api.get<IResponse<IEmotionContainer[]>>(
        `${emotionContainerPath}/history` + inter
    )

    return response.data
}

/**
 * Fetch emotion containers by category
 * @param category - The category to filter by
 */
export const fetchEmotionCategoryContainers = async (
    interval?: IDateInterval
) => {
    const currDate = new Date()

    const response = await _api.get<IResponse<IEmotionContainer[]>>(
        `${tasksCategoriesPath}/statistic?start=${dateToStringFormat(
            interval?.startDate ?? startOfMonth(currDate)
        )}&end=${dateToStringFormat(interval?.endDate ?? endOfMonth(currDate))}`
    )
    return response.data
}

/**
 * Fetch emotion containers for a specific day of the week
 * @param day - The day of the week (monday, tuesday, etc.)
 */
export const fetchEmotionContainersByDay = async (day: string) => {
    try {
        // For development, return mock data for the specified day
        return (
            mockWeeklyContainers[
                day.toLowerCase() as keyof typeof mockWeeklyContainers
            ] || []
        )

        // When API is ready:
        // const response = await baseApiInstance.get(`${emotionContainerPath}?day=${day}`)
        // return response.data
    } catch (error) {
        console.error(
            `Failed to fetch emotion containers for day ${day}:`,
            error
        )
        throw error
    }
}

/**
 * Fetch weekly emotion containers
 */
export const fetchWeeklyEmotionContainers = async () => {
    const currDate = new Date()
    const response = await fetchEmotionContainers({
        startDate: startOfWeek(currDate, { weekStartsOn: 2 }),
        endDate: endOfWeek(currDate, { weekStartsOn: 1 }),
    })

    return response
}

/**
 * Update an emotion container
 * @param emotionContainer - The updated emotion container
 */
export const updateEmotionContainer = async (
    emotionContainer: IEmotionContainer
) => {
    try {
        // For development, return the updated container
        return emotionContainer

        // When API is ready:
        // const response = await baseApiInstance.put(
        //   `${emotionContainerPath}/${emotionContainer.id}`,
        //   emotionContainer
        // )
        // return response.data
    } catch (error) {
        console.error('Failed to update emotion container:', error)
        throw error
    }
}

/**
 * Create a new emotion container
 * @param emotionContainer - The emotion container to create
 */
export const createEmotionContainer = async (
    emotionContainer: Omit<IEmotionContainer, 'id'>
) => {
    try {
        // For development, create a mock ID and return
        const newEmotionContainer = {
            ...emotionContainer,
            id: Date.now().toString(),
        }
        return newEmotionContainer

        // When API is ready:
        // const response = await baseApiInstance.post(emotionContainerPath, emotionContainer)
        // return response.data
    } catch (error) {
        console.error('Failed to create emotion container:', error)
        throw error
    }
}

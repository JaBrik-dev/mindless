import { IEmotionCalendar } from '../model'
import { emotionContainerPath } from '../config'
import { baseApiInstance } from '@shared/api'
import { resetHours } from '@shared/lib/hours'
import { nextMonday } from 'date-fns'

// Mock data for development
const mockEmotionsCalendar: IEmotionCalendar[] = [
    {
        colors: ['#9358A0', '#3997CA'],
        date: resetHours(new Date()).toISOString(),
    },
    {
        colors: ['#FF9600'],
        date: resetHours(nextMonday(new Date())).toISOString(),
    },
]

/**
 * Fetch emotion calendar
 */
export const fetchEmotionsCalendar = async () => {
    try {
        // For development, return mock data
        return mockEmotionsCalendar

        // When API is ready:
        // const response = await baseApiInstance.get(emotionContainerPath)
        // return response.data
    } catch (error) {
        console.error('Failed to fetch emotion containers:', error)
        throw error
    }
}

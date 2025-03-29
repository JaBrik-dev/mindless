import { IDateInterval } from '@shared/model'
import { lastDayOfMonth, startOfMonth } from 'date-fns'

function getMonthInterval(month: Date): Required<IDateInterval> {
    const firstMonthDay = startOfMonth(month)
    const endMonthDay = lastDayOfMonth(month)

    return {
        startDate: firstMonthDay,
        endDate: endMonthDay,
    }
}

export default getMonthInterval

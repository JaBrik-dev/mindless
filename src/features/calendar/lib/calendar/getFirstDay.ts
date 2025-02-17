import { resetHours } from '@shared/lib/hours'
import { startOfMonth, startOfWeek } from 'date-fns'

function getFirstDay(isWeekly: boolean, month: Date) {
    if (isWeekly) {
        return resetHours(startOfWeek(month, { weekStartsOn: 1 }))
    } else {
        return resetHours(startOfMonth(month))
    }
}

export default getFirstDay

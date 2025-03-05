import { resetHours } from '@shared/lib/hours'
// import { startOfMonth, startOfWeek } from 'date-fns'

function getFirstDay(_: boolean, month: Date) {
    // if (isWeekly) {
    //     return resetHours(startOfWeek(month, { weekStartsOn: 1 }))
    // } else {
    //     return resetHours(startOfMonth(month))
    // }
    return resetHours(month)
}

export default getFirstDay

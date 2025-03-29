import { isThisWeek } from 'date-fns'

function isThisWeekRuLocale(date: Date) {
    return isThisWeek(date, { weekStartsOn: 1 })
}

export default isThisWeekRuLocale

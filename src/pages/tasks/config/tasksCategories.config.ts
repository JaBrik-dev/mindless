import { isThisWeekRuLocale } from '@shared/lib/date'
import { isAfter, isToday, isTomorrow } from 'date-fns'

const tasksCategories: {
    id: string
    name: string
    filter: (date: Date, isChecked: boolean) => boolean
}[] = [
    {
        name: 'Сегодня',
        filter: (date, isChecked) => !isChecked && isToday(date),
        id: '1',
    },
    {
        name: 'Завтра',
        filter: (date, isChecked) => !isChecked && isTomorrow(date),
        id: '2',
    },
    {
        name: 'На неделе',
        filter: (date, isChecked) =>
            !isChecked &&
            isThisWeekRuLocale(date) &&
            isAfter(date, new Date()) &&
            !isToday(date) &&
            !isTomorrow(date),
        id: '3',
    },
    {
        name: 'Позже',
        filter: (date, isChecked) =>
            !isChecked &&
            !isThisWeekRuLocale(date) &&
            isAfter(date, new Date()),
        id: '4',
    },
    {
        name: 'Завершенные',
        filter: (_, isChecked) => isChecked,
        id: '5',
    },
]

export default tasksCategories

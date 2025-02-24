import { isThisWeek, isToday, isTomorrow } from 'date-fns'

const tasksCategories: {
    id: string
    name: string
    filter: (date: Date) => boolean
}[] = [
    {
        name: 'Сегодня',
        filter: (date) => isToday(date),
        id: '1',
    },
    {
        name: 'Завтра',
        filter: (date) => isTomorrow(date),
        id: '2',
    },
    {
        name: 'На неделе',
        filter: (date) =>
            isThisWeek(date) && !isToday(date) && !isTomorrow(date),
        id: '3',
    },
    {
        name: 'Позже',
        filter: (date) => !isThisWeek(date),
        id: '4',
    },
]

export default tasksCategories

import dayjs from 'dayjs'

function formatDateToYear(date: Date) {
    return dayjs(date).format('YYYY')
}

export default formatDateToYear

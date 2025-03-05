import dayjs from 'dayjs'

function formatDate(date: Date) {
    return dayjs(date).format('DD MMMM')
}

export default formatDate

import { firstLetterToUppercase } from '@shared/lib/strings'

import dayjs from 'dayjs'

function formatDateToMonth(date: Date) {
    return firstLetterToUppercase(dayjs(date).format('MMMM'))
}

export default formatDateToMonth

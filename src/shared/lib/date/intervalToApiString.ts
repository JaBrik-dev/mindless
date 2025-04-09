import { IDateInterval } from '@shared/model'
import dateToStringFormat from './dateToStringFormat'
import { resetHours } from '../hours'
import { endOfMonth, startOfMonth } from 'date-fns'

function intervalToApiString(
    interval?: IDateInterval,
    options?: {
        monthlyByDefault: boolean
    }
) {
    const currDate = new Date()

    const startDate = interval?.startDate
        ? resetHours(interval.startDate)
        : null
    const endDate = interval?.endDate ? resetHours(interval.endDate) : null

    let inter = interval
        ? `?start=${dateToStringFormat(
              startDate ?? resetHours(currDate)
          )}&end=${dateToStringFormat(endDate ?? resetHours(currDate))}`
        : ''

    if (options?.monthlyByDefault) {
        inter = `?start=${dateToStringFormat(
            startDate ?? resetHours(startOfMonth(currDate))
        )}&end=${dateToStringFormat(
            endDate ?? resetHours(endOfMonth(currDate))
        )}`
    }

    return inter
}

export default intervalToApiString

import { IDateInterval } from '@shared/model'
import dateToStringFormat from './dateToStringFormat'

function intervalToApiString(interval: IDateInterval) {
    const inter = interval
        ? `?start=${dateToStringFormat(
              interval?.startDate ?? new Date()
          )}&end=${dateToStringFormat(interval?.endDate ?? new Date())}`
        : ''
    return inter
}

export default intervalToApiString

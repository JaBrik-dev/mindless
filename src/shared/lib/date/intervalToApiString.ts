import { IDateInterval } from '@shared/model'

function intervalToApiString(interval: IDateInterval) {
    const inter = interval
        ? `?start=${(interval?.startDate ?? new Date()).toISOString()}&end=${(
              interval?.endDate ?? new Date()
          ).toISOString()}`
        : ''
    return inter
}

export default intervalToApiString

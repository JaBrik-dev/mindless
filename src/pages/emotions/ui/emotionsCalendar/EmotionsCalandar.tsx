import { useCallback, useEffect, useState } from 'react'

import {
    fetchEmotionsCalendar,
    IEmotionCalendar,
} from '@entities/emotionCalendar'
import { IDay } from '@features/calendar/model'
import { CalendarComponent } from '@features/calendar/ui'
import { getGradientFromColors } from '@shared/lib/colors'
import { IDateInterval, StateMachineStatuses } from '@shared/model'
import { StatusRenderer } from '@shared/ui'
import { resetHours } from '@shared/lib/hours'
import { dateToStringFormat } from '@shared/lib/date'

function formatToCalendarDate(date: string) {
    const calendarDate = resetHours(new Date(date))

    return dateToStringFormat(calendarDate)
}

interface IProps {
    interval: Required<IDateInterval>
    onMonthChange: (month: Date) => void
}

function EmotionsCalandar({ interval, onMonthChange }: IProps) {
    const [emotionsCalendarData, setEmotionsCalendarData] = useState<
        IEmotionCalendar[]
    >([])
    const [status, setStatus] = useState<StateMachineStatuses>(
        StateMachineStatuses.Loading
    )

    const handleMonthChange = useCallback(
        (date: Date) => {
            onMonthChange(date)
        },
        [onMonthChange]
    )

    useEffect(() => {
        setStatus(StateMachineStatuses.Loading)

        fetchEmotionsCalendar(interval)
            .then((resp) => {
                setEmotionsCalendarData(resp.data)
                setStatus(StateMachineStatuses.Idle)
            })
            .catch(() => setStatus(StateMachineStatuses.Error))
    }, [])

    const days = emotionsCalendarData.reduce(
        (prev: { [key: string]: IDay }, { colors, date }) => {
            const calendarDate = formatToCalendarDate(date)

            prev[`${calendarDate}`] = {
                color:
                    colors.length > 1
                        ? `linear-gradient(${getGradientFromColors(colors)})`
                        : colors[0],
            }
            return prev
        },
        {}
    )

    return (
        <StatusRenderer
            status={status}
            component={
                <CalendarComponent
                    onMonthChange={handleMonthChange}
                    selectedDays={days}
                    mt={'24px'}
                    disabled
                />
            }
        />
    )
}

export default EmotionsCalandar

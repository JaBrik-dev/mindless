import { useCallback, useEffect, useState } from 'react'

import {
    fetchEmotionsCalendar,
    IEmotionCalendar,
} from '@entities/emotionCalendar'
import { IDay } from '@features/calendar/model'
import { CalendarComponent } from '@features/calendar/ui'
import { getGradientFromColors } from '@shared/lib/colors'
import { StateMachineStatuses } from '@shared/model'
import { StatusRenderer } from '@shared/ui'
import { lastDayOfMonth, startOfMonth } from 'date-fns'

function EmotionsCalandar() {
    const [currMonth, setCurrMonth] = useState<Date>(new Date())

    const [emotionsCalendarData, setEmotionsCalendarData] = useState<
        IEmotionCalendar[]
    >([])
    const [status, setStatus] = useState<StateMachineStatuses>(
        StateMachineStatuses.Loading
    )

    const handleDateSelect = useCallback((date: Date) => {
        setCurrMonth(date)
    }, [])

    useEffect(() => {
        setStatus(StateMachineStatuses.Loading)

        const firstDayOfMonth = startOfMonth(currMonth)
        const endDayOfMonth = lastDayOfMonth(currMonth)

        setTimeout(() => {
            fetchEmotionsCalendar({
                startDate: firstDayOfMonth,
                endDate: endDayOfMonth,
            })
                .then((resp) => {
                    setEmotionsCalendarData(resp.data)
                    setStatus(StateMachineStatuses.Idle)
                })
                .catch(() => setStatus(StateMachineStatuses.Error))
        }, 1000)
    }, [])

    const days = emotionsCalendarData.reduce(
        (prev: { [key: string]: IDay }, { colors, date }) => {
            prev[`${date}`] = {
                color: `linear-gradient(${getGradientFromColors(colors)})`,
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
                    onMonthChange={handleDateSelect}
                    selectedDays={days}
                    mt={'24px'}
                    disabled
                />
            }
        />
    )
}

export default EmotionsCalandar

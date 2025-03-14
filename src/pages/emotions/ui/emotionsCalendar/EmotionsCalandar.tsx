import { useEffect, useState } from 'react'

import {
    fetchEmotionsCalendar,
    IEmotionCalendar,
} from '@entities/emotionCalendar'
import { IDay } from '@features/calendar/model'
import { CalendarComponent } from '@features/calendar/ui'
import { getGradientFromColors } from '@shared/lib/colors'
import { StateMachineStatuses } from '@shared/model'
import { StatusRenderer } from '@shared/ui'

function EmotionsCalandar() {
    const [emotionsCalendarData, setEmotionsCalendarData] = useState<
        IEmotionCalendar[]
    >([])
    const [status, setStatus] = useState<StateMachineStatuses>(
        StateMachineStatuses.Loading
    )

    useEffect(() => {
        setStatus(StateMachineStatuses.Loading)

        setTimeout(() => {
            fetchEmotionsCalendar()
                .then((data) => {
                    setEmotionsCalendarData(data)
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
                <CalendarComponent selectedDays={days} mt={'24px'} disabled />
            }
        />
    )
}

export default EmotionsCalandar

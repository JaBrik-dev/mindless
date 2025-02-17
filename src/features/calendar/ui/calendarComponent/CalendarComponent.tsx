import { useCallback, useMemo, useState } from 'react'
import CalendarDayComponent from '../calendarDayComponent/CalendarDayComponent'
import { getDaysInMonth, setDate, startOfMonth, startOfWeek } from 'date-fns'
import { CalendarWrapper, ColoredText, DaysWrapper } from './styles'
import { resetHours } from '@shared/lib/hours'
import { getFirstDay } from '@features/calendar/lib/calendar'
import { Typography } from '@mui/material'
import dayjs from 'dayjs'
import { firstLetterToUppercase } from '@shared/lib/string'

interface IDay {
    color: string
}

interface IProps {
    isWeeklyCalendar?: boolean
    allowMultiplySelect?: boolean
    disableSelect?: boolean
    selectedDays?: { [key: string]: IDay }
    activeColor?: string
    onDateSelect?: (date: Date) => void
    toggleDay?: boolean
    startDay?: Date
}

const currDate = new Date()

function CalendarComponent({
    isWeeklyCalendar = false,
    selectedDays,
    toggleDay = false,
    disableSelect = false,
    allowMultiplySelect = false,
    activeColor = '#FF0000',
    onDateSelect,
    startDay = currDate,
}: IProps) {
    const [month] = useState(startDay)
    const [selectedDates, setSelectedDates] = useState(
        selectedDays ?? {
            [`${getFirstDay(isWeeklyCalendar, month)}`]: {
                color: activeColor,
            },
        }
    )

    const handleSelectDate = useCallback(
        (date: Date) => {
            if (disableSelect) return

            if (onDateSelect) {
                onDateSelect(date)
            }

            setSelectedDates((dates) => {
                if (toggleDay && dates[`${date}`]) {
                    const newDates = { ...dates }

                    delete newDates[`${date}`]

                    return newDates
                }

                const newDate = { [`${date}`]: { color: activeColor } }

                return allowMultiplySelect
                    ? {
                          ...dates,
                          ...newDate,
                      }
                    : newDate
            })
        },
        [
            activeColor,
            allowMultiplySelect,
            disableSelect,
            onDateSelect,
            toggleDay,
        ]
    )

    const days = useMemo(() => {
        const days = isWeeklyCalendar
            ? Array.from(Array(7).keys())
            : Array.from(Array(getDaysInMonth(month)).keys())
        const firstDay = isWeeklyCalendar
            ? startOfWeek(month, { weekStartsOn: 1 })
            : startOfMonth(month)

        const daysItems = days.map((dayNumber) => {
            const day = resetHours(
                setDate(firstDay, firstDay.getDate() + dayNumber)
            )

            const selectedDay = selectedDates[`${day}`]

            return (
                <CalendarDayComponent
                    key={dayNumber}
                    date={day}
                    isActive={selectedDay ? true : false}
                    activeColor={selectedDay ? selectedDay.color : undefined}
                    onSelectDate={handleSelectDate}
                />
            )
        })

        return daysItems
    }, [isWeeklyCalendar, month, selectedDates, handleSelectDate])

    return (
        <CalendarWrapper>
            <Typography variant="h6">
                {firstLetterToUppercase(dayjs(month).format('MMMM'))}{' '}
                <ColoredText>{dayjs(month).format('YYYY')}</ColoredText> г.
            </Typography>
            <DaysWrapper>{days}</DaysWrapper>
        </CalendarWrapper>
    )
}

export default CalendarComponent

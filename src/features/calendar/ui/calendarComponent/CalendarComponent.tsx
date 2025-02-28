import { useCallback, useMemo, useState } from 'react'
import CalendarDayComponent from '../calendarDayComponent/CalendarDayComponent'
import { getDaysInMonth, setDate, startOfMonth, startOfWeek } from 'date-fns'
import { ColoredText } from './styles'
import { resetHours } from '@shared/lib/hours'
import { getFirstDay } from '@features/calendar/lib/calendar'
import { alpha, Box, BoxProps, Grid2, Typography } from '@mui/material'
import dayjs from 'dayjs'
import { firstLetterToUppercase } from '@shared/lib/strings'
import weekNames from '@features/calendar/config/weekNames.config'

interface IDay {
    color: string
}

interface IProps extends BoxProps {
    isWeeklyCalendar?: boolean
    allowMultiplySelect?: boolean
    disabled?: boolean
    selectedDays?: { [key: string]: IDay }
    activeColor?: string
    contrastColor?: string
    onDateSelect?: (date: Date) => void
    toggleDay?: boolean
    startDay?: Date
    nobg?: boolean
    width?: string | number
}

const currDate = new Date()

function CalendarComponent({
    isWeeklyCalendar = false,
    selectedDays,
    toggleDay = false,
    disabled = false,
    allowMultiplySelect = false,
    activeColor = `linear-gradient(60deg, ${alpha('#4397CC', 1)} 6%, ${alpha(
        '#b576c4',
        1
    )} 63%)`,
    contrastColor = '#FFF',
    onDateSelect,
    nobg,
    startDay = currDate,
    width,
    ...props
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
            if (disabled) return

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
        [activeColor, allowMultiplySelect, disabled, onDateSelect, toggleDay]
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
                <Grid2 size={1.7}>
                    <CalendarDayComponent
                        key={dayNumber}
                        disabled={disabled}
                        nobg={nobg}
                        date={day}
                        contrastColor={contrastColor}
                        isActive={selectedDay ? true : false}
                        activeColor={
                            selectedDay ? selectedDay.color : undefined
                        }
                        onSelectDate={handleSelectDate}
                    />
                </Grid2>
            )
        })

        return daysItems
    }, [
        isWeeklyCalendar,
        month,
        selectedDates,
        disabled,
        nobg,
        contrastColor,
        handleSelectDate,
    ])

    const headerWeekNames = useMemo(() => {
        return weekNames.map((name) => {
            return (
                <Grid2 size={1.7}>
                    <Typography
                        sx={(theme) => ({
                            color: theme.palette.primary.dark,
                        })}
                        key={name}
                    >
                        {name}
                    </Typography>
                </Grid2>
            )
        })
    }, [])

    return (
        <Box
            margin={'0 auto'}
            maxWidth={!isWeeklyCalendar ? '500px' : undefined}
            width={width ?? '100%'}
            {...props}
        >
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}
            >
                <Typography color="secondary" variant="h5">
                    {firstLetterToUppercase(dayjs(month).format('MMMM'))}{' '}
                    <ColoredText>{dayjs(month).format('YYYY')}</ColoredText> г.
                </Typography>
            </Box>
            <Grid2 ml={'10px'} mt={'20px'} container spacing={2.5}>
                {headerWeekNames}
            </Grid2>
            <Grid2 /* ml={'-10px'} */ container spacing={1}>
                {days}
            </Grid2>
        </Box>
    )
}

export default CalendarComponent

import { useCallback, useMemo, useState } from 'react'
import CalendarDayComponent from '../calendarDayComponent/CalendarDayComponent'
import {
    addMonths,
    addWeeks,
    getDaysInMonth,
    isMonday,
    isSameMonth,
    previousMonday,
    setDate,
    startOfMonth,
    startOfWeek,
    subMonths,
    subWeeks,
} from 'date-fns'
import { ColoredText } from './styles'
import { resetHours } from '@shared/lib/hours'
import { getFirstDay } from '@features/calendar/lib/calendar'
import {
    alpha,
    Box,
    BoxProps,
    Grid2,
    Typography,
    useTheme,
} from '@mui/material'
import weekNames from '@features/calendar/config/weekNames.config'
import formatDateToMonth from '@features/calendar/lib/date/formatDateToMonth'
import formatDateToYear from '@features/calendar/lib/date/formatDateToYear'

import { IDay } from '@features/calendar/model'

import RightArrow from '@assets/icons/calendar-icons/arrow-right.svg?react'
import LeftArrow from '@assets/icons/calendar-icons/arrow-left.svg?react'
import ButtonWithIcon from '../buttonWithIcon/ButtonWithIcon'
import { dateToStringFormat } from '@shared/lib/date'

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
    withoutBtns?: boolean
    onMonthChange?: (date: Date) => void
}

const currDate = new Date()

function getMonthDays(month: Date, isWeekly: boolean) {
    let firstDay = isWeekly
        ? startOfWeek(month, { weekStartsOn: 1 })
        : startOfMonth(month)

    let days: number[]

    if (!isMonday(firstDay) && !isWeekly) {
        // Меняю первый день на предыдущий понедельник, чтобы отсчёт дней вёлся с предыдущего понедельника
        firstDay = previousMonday(firstDay)

        // Первый день не является понедельником, а мы хотим начать отсчёт дней, именно с понедельника
        const daysFromMonday = getDaysInMonth(firstDay) - firstDay.getDate() + 1

        days = Array.from(Array(getDaysInMonth(month) + daysFromMonday).keys())
    } else if (!isWeekly) {
        days = Array.from(Array(getDaysInMonth(month)).keys())
    } else {
        days = Array.from(Array(7).keys())
    }

    return { days, firstDay }
}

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
    onMonthChange,
    withoutBtns,
    ...props
}: IProps) {
    const [month, setMonth] = useState(startDay)
    const [selectedDates, setSelectedDates] = useState(
        selectedDays ?? {
            [dateToStringFormat(getFirstDay(isWeeklyCalendar, month))]: {
                color: activeColor,
            },
        }
    )

    const handleChangeMonth = useCallback(
        (direction: 'next' | 'prev') => {
            setMonth((currMonth) => {
                let month: Date = subMonths(currMonth, 1)

                if (direction === 'next') {
                    month = addMonths(currMonth, 1)
                }

                if (onMonthChange) {
                    onMonthChange(month)
                }

                return month
            })
        },
        [onMonthChange]
    )

    const handleChangeWeek = useCallback((direction: 'next' | 'prev') => {
        setMonth((currMonth) => {
            let week: Date = subWeeks(currMonth, 1)

            if (direction === 'next') {
                week = addWeeks(currMonth, 1)
            }

            return week
        })
    }, [])

    const handleSelectDate = useCallback(
        (date: Date) => {
            if (disabled) return

            if (onDateSelect) {
                onDateSelect(date)
            }

            const stringDate = dateToStringFormat(date)

            setSelectedDates((dates) => {
                if (toggleDay && dates[stringDate]) {
                    const newDates = { ...dates }

                    delete newDates[stringDate]

                    return newDates
                }

                const newDate = { [stringDate]: { color: activeColor } }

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

    const theme = useTheme()

    const days = useMemo(() => {
        const { firstDay, days } = getMonthDays(month, isWeeklyCalendar)

        const daysItems = days.map((dayNumber) => {
            const day = resetHours(
                setDate(firstDay, firstDay.getDate() + dayNumber)
            )
            const stringDay = dateToStringFormat(day)

            const selectedDay = selectedDates[stringDay]

            const isPrevMonth = !isSameMonth(day, month)

            const isDisabled =
                (isPrevMonth && !isWeeklyCalendar) || disabled || !!selectedDay
            const color = isDisabled
                ? theme.palette.text.disabled + ' !important'
                : undefined
            const isDayActive = selectedDay ? true : false
            const dayActiveColor = selectedDay ? selectedDay.color : undefined
            const onDateSelect = isDisabled ? undefined : handleSelectDate

            return (
                <Grid2 key={dayNumber} size={1.71428571429}>
                    <CalendarDayComponent
                        disabled={isDisabled}
                        nobg={nobg}
                        date={day}
                        color={color}
                        contrastColor={contrastColor}
                        isActive={isDayActive}
                        activeColor={dayActiveColor}
                        onSelectDate={onDateSelect}
                    />
                </Grid2>
            )
        })

        return daysItems
    }, [
        month,
        isWeeklyCalendar,
        selectedDates,
        disabled,
        nobg,
        theme.palette.text.disabled,
        contrastColor,
        handleSelectDate,
    ])

    const headerWeekNames = useMemo(() => {
        return weekNames.map((name) => {
            return (
                <Grid2 key={name} size={1.71428571429}>
                    <Typography
                        sx={(theme) => ({
                            color: theme.palette.primary.dark,
                        })}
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
            <Grid2 width={'100%'} spacing={0} container>
                <Grid2 size={{ smallMobile: 8.8, mobile: 9.45, desktop: 10 }}>
                    <Typography color="secondary" variant="h5">
                        {formatDateToMonth(month)}{' '}
                        <ColoredText>{formatDateToYear(month)}</ColoredText> г.
                    </Typography>
                </Grid2>
                {!withoutBtns ? (
                    <Grid2
                        size={{ smallMobile: 3.2, mobile: 2.45, desktop: 2 }}
                    >
                        <Box
                            sx={{
                                width: '72px',
                                justifyContent: 'space-between',
                            }}
                            display={'flex'}
                        >
                            <ButtonWithIcon
                                onClick={() => {
                                    if (isWeeklyCalendar) {
                                        handleChangeWeek('prev')
                                    } else {
                                        handleChangeMonth('prev')
                                    }
                                }}
                            >
                                <LeftArrow />
                            </ButtonWithIcon>
                            <ButtonWithIcon
                                onClick={() => {
                                    if (isWeeklyCalendar) {
                                        handleChangeWeek('next')
                                    } else {
                                        handleChangeMonth('next')
                                    }
                                }}
                            >
                                <RightArrow />
                            </ButtonWithIcon>
                        </Box>
                    </Grid2>
                ) : null}
            </Grid2>

            <Grid2 ml={'10px'} mt={'20px'} container spacing={2.5}>
                {headerWeekNames}
            </Grid2>
            <Grid2 container spacing={1}>
                {days}
            </Grid2>
        </Box>
    )
}

export default CalendarComponent

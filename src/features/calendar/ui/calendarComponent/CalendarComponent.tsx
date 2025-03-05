import { useCallback, useMemo, useState } from 'react'
import CalendarDayComponent from '../calendarDayComponent/CalendarDayComponent'
import {
    addMonths,
    getDaysInMonth,
    setDate,
    startOfMonth,
    startOfWeek,
    subMonths,
} from 'date-fns'
import { ColoredText } from './styles'
import { resetHours } from '@shared/lib/hours'
import { getFirstDay } from '@features/calendar/lib/calendar'
import { alpha, Box, BoxProps, Grid2, Typography } from '@mui/material'
import weekNames from '@features/calendar/config/weekNames.config'
import formatDateToMonth from '@features/calendar/lib/date/formatDateToMonth'
import formatDateToYear from '@features/calendar/lib/date/formatDateToYear'

import RightArrow from '@assets/icons/calendar-icons/arrow-right.svg?react'
import LeftArrow from '@assets/icons/calendar-icons/arrow-left.svg?react'
import ButtonWithIcon from '../buttonWithIcon/ButtonWithIcon'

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
    withoutBtns?: boolean
    onMonthChange?: (date: Date) => void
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
    onMonthChange,
    withoutBtns,
    ...props
}: IProps) {
    const [month, setMonth] = useState(startDay)
    const [selectedDates, setSelectedDates] = useState(
        selectedDays ?? {
            [`${getFirstDay(isWeeklyCalendar, month)}`]: {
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
                <Grid2 size={1.71428571429}>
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
                <Grid2 size={1.71428571429}>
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
                                onClick={() => handleChangeMonth('prev')}
                            >
                                <LeftArrow />
                            </ButtonWithIcon>
                            <ButtonWithIcon
                                onClick={() => handleChangeMonth('next')}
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

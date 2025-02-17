import { ChipButtonComponent } from '@shared/ui'
import { getDate, isValid } from 'date-fns'
import { useMemo } from 'react'

interface IProps {
    activeColor?: string
    isActive: boolean
    onSelectDate: (date: Date) => void
    date: Date
}

function CalendarDayComponent({
    activeColor,
    isActive,
    onSelectDate,
    date,
}: IProps) {
    const day = useMemo(() => {
        if (date && isValid(date)) {
            const day = getDate(date)

            return day
        }

        return ''
    }, [date])

    return (
        <ChipButtonComponent
            isActive={isActive}
            activeColor={activeColor}
            onClick={() => onSelectDate(date)}
            label={day}
            sx={{
                borderRadius: '35px !important',
                padding: '21px 0px !important',
                fontSize: '16px',
                width: 45,
            }}
        />
    )
}

export default CalendarDayComponent

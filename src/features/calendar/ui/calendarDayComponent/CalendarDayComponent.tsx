import { Box } from '@mui/material'
import { ChipComponent } from '@shared/ui'
import { getDate, isValid } from 'date-fns'
import { useMemo } from 'react'

interface IProps {
    activeColor?: string
    contrastColor?: string
    isActive: boolean
    onSelectDate?: (date: Date) => void
    nobg?: boolean
    date: Date
    disabled?: boolean
    color?: string
}

function CalendarDayComponent({
    activeColor,
    contrastColor,
    isActive,
    onSelectDate = () => {},
    date,
    nobg,
    disabled = false,
    color,
}: IProps) {
    const day = useMemo(() => {
        if (date && isValid(date)) {
            const day = getDate(date)

            return day
        }

        return ''
    }, [date])

    console.log(activeColor)

    return (
        <Box
            sx={{
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'center',
            }}
        >
            <ChipComponent
                clickable={!disabled}
                isActive={isActive}
                activeColor={activeColor}
                contrastColor={contrastColor}
                onClick={() => onSelectDate(date)}
                label={day}
                sx={{
                    borderRadius: '88px !important',
                    padding: '0px 0px !important',
                    fontSize: '16px',
                    width: '42px',
                    height: '40px',
                    mt: '2px',
                    color: color,
                    boxShadow: nobg ? 'none !important' : null,
                    '& .MuiChip-label': {
                        padding: '0px 0px !important',
                    },
                }}
            />
        </Box>
    )
}

export default CalendarDayComponent

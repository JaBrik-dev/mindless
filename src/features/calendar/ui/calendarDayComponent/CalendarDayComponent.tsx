import { Box, Typography } from '@mui/material'
import { firstLetterToUppercase } from '@shared/lib/strings'
import { ChipButtonComponent } from '@shared/ui'
import { getDate, isValid } from 'date-fns'
import dayjs from 'dayjs'
import { useMemo } from 'react'

interface IProps {
    activeColor?: string
    contrastColor?: string
    isActive: boolean
    onSelectDate: (date: Date) => void
    nobg?: boolean
    date: Date
}

function CalendarDayComponent({
    activeColor,
    contrastColor,
    isActive,
    onSelectDate,
    date,
    nobg,
}: IProps) {
    const day = useMemo(() => {
        if (date && isValid(date)) {
            const day = getDate(date)

            return day
        }

        return ''
    }, [date])

    return (
        <Box
            sx={{
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'center',
            }}
        >
            <Typography
                sx={(theme) => ({
                    color: theme.palette.primary.dark,
                })}
            >
                {firstLetterToUppercase(dayjs(date).format('dd'))}
            </Typography>
            <ChipButtonComponent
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

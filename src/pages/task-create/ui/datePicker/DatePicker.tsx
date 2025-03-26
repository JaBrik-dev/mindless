import { CalendarComponent } from '@features/calendar/ui'
import { Button, Dialog, DialogContent } from '@mui/material'
import formatDate from '@pages/task-create/lib/dates/formatDate'
import { useCallback, useState, useEffect } from 'react'

interface DatePickerProps {
    selectedDate?: Date
    onDateChange?: (date: Date) => void
}

function DatePicker({ selectedDate, onDateChange }: DatePickerProps) {
    const [pickedDate, setPickedDate] = useState<Date>(
        selectedDate || new Date()
    )
    const [isDialogOpen, setIsDialogOpen] = useState(false)

    // Sync internal state with external prop
    useEffect(() => {
        if (selectedDate) {
            console.log(selectedDate)
            setPickedDate(selectedDate)
        }
    }, [selectedDate])

    const handleOpenDialog = useCallback(() => {
        setIsDialogOpen(true)
    }, [])

    const handleCloseDialog = useCallback(() => {
        setIsDialogOpen(false)
    }, [])

    const onDateSelect = useCallback(
        (date: Date) => {
            setPickedDate(date)
            handleCloseDialog()

            // Notify parent component about date change
            if (onDateChange) {
                onDateChange(date)
            }
        },
        [handleCloseDialog, onDateChange]
    )

    return (
        <>
            <Button
                sx={() => ({
                    width: '117px',
                })}
                onClick={handleOpenDialog}
                variant="outlined"
            >
                {formatDate(pickedDate)}
            </Button>

            <Dialog open={isDialogOpen} onClose={handleCloseDialog}>
                <DialogContent>
                    <CalendarComponent
                        onDateSelect={onDateSelect}
                        startDay={pickedDate}
                        nobg
                    />
                </DialogContent>
            </Dialog>
        </>
    )
}

export default DatePicker

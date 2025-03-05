import { CalendarComponent } from '@features/calendar/ui'
import { Button, Dialog, DialogContent } from '@mui/material'
import formatDate from '@pages/task-create/lib/dates/formatDate'
import { useCallback, useState } from 'react'

function DatePicker() {
    const [pickedDate, setPickedDate] = useState<Date>(new Date())
    const [isDialogOpen, setIsDialogOpen] = useState(false)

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
        },
        [handleCloseDialog]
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

import { Box, Button, IconButton, TextField, Typography } from '@mui/material'
import { useState, useCallback, useEffect } from 'react'

import CloseIcon from '@assets/icons/close-icon.svg?react'
import { CategoriesListComponent } from '@widgets/categoriesList/ui'
import DatePicker from '../datePicker/DatePicker'
import TimeInput from '../timeInput/TimeInput'

function TaskCreate() {
    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [selectedTime, setSelectedTime] = useState('')
    const [selectedDate, setSelectedDate] = useState<Date>(new Date())
    const [selectedCategory, setSelectedCategory] = useState<string | undefined>()
    const [isFormValid, setIsFormValid] = useState(false)

    const handleTimeChange = useCallback((time: string) => {
        setSelectedTime(time)
    }, [])

    const handleDateChange = useCallback((date: Date) => {
        setSelectedDate(date)
    }, [])

    const handleCategorySelect = useCallback((categoryId?: string) => {
        setSelectedCategory(categoryId)
    }, [])

    // Validate form inputs
    useEffect(() => {
        const isTitleValid = taskTitle.trim() !== ''
        const isDescriptionValid = taskDescription.trim() !== ''
        const isTimeValid = selectedTime !== ''
        const isCategoryValid = !!selectedCategory
        
        setIsFormValid(
            isTitleValid && 
            isDescriptionValid && 
            isTimeValid && 
            isCategoryValid
        )
    }, [taskTitle, taskDescription, selectedTime, selectedCategory])

    const handleCreateTask = useCallback(() => {
        // Task creation logic will go here
        const taskData = {
            title: taskTitle,
            subtitle: taskDescription,
            date: selectedDate.toISOString(),
            time: selectedTime,
            category: selectedCategory,
        }
        
        console.log('Task data to submit:', taskData)
        // Add code to dispatch a create task action here
    }, [taskTitle, taskDescription, selectedDate, selectedTime, selectedCategory])

    return (
        <Box>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                }}
            >
                <IconButton
                    LinkComponent={'a'}
                    href="/"
                    sx={{
                        fontSize: '32px',
                    }}
                    color="primary"
                >
                    <CloseIcon
                        style={{
                            borderRadius: '100%',
                            boxShadow: `0px 0px 4px -2px #000000`,
                        }}
                    />
                </IconButton>
            </Box>
            <Typography align="center" variant="h5">
                Создайте новую задачу
            </Typography>
            <Box
                sx={{
                    width: '90%',
                    margin: '38px auto',
                }}
            >
                <TextField
                    color="secondary"
                    variant="outlined"
                    placeholder="Название"
                    fullWidth
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                />
                <TextField
                    sx={{
                        mt: '17px',
                    }}
                    placeholder="Описание"
                    color="secondary"
                    variant="outlined"
                    fullWidth
                    multiline
                    value={taskDescription}
                    onChange={(e) => setTaskDescription(e.target.value)}
                />
            </Box>
            <Typography align="center" variant="h5">
                Выберите категорию задачи
            </Typography>

            <CategoriesListComponent
                onSelectCategory={handleCategorySelect}
                sx={{
                    justifyContent: 'center',
                    gap: '8px',
                }}
                mt={'11px'}
            />

            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '24px',
                    mt: '24px',
                }}
            >
                <DatePicker selectedDate={selectedDate} onDateChange={handleDateChange} />
                <TimeInput
                    initialTime={selectedTime}
                    onChange={handleTimeChange}
                />
            </Box>
            <Box
                sx={{
                    mt: '52px',
                    display: 'flex',
                    justifyContent: 'center',
                }}
            >
                <Button
                    sx={{
                        padding: '10px 70px !important',
                    }}
                    color="secondary"
                    variant="contained"
                    disabled={!isFormValid}
                    onClick={handleCreateTask}
                >
                    Создать задачу
                </Button>
            </Box>
        </Box>
    )
}

export default TaskCreate
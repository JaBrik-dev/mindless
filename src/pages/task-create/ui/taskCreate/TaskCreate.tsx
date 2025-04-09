import { Box, Button, TextField, Typography } from '@mui/material'
import { useState, useCallback, useEffect } from 'react'

// import CloseIcon from '@assets/icons/close-icon.svg?react'
import { CategoriesListComponent } from '@widgets/categoriesList/ui'
import DatePicker from '../datePicker/DatePicker'
import TimeInput from '../timeInput/TimeInput'
import { CreatePageLayout } from '@shared/ui'
import { useAppDispatch } from '@shared/lib/appHooks'
import { createTask } from '@entities/task/api'
import { useNavigate } from 'react-router'
import { CreateTask } from '@entities/task/model'
import { dateToStringFormat } from '@shared/lib/date'
import { useErrors } from '@shared/lib/apiHooks'
import ErrorText from '../errorText/ErrorText'
import dayjs from 'dayjs'

function TaskCreate() {
    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [selectedDate, setSelectedDate] = useState<Date>(new Date())
    const [selectedTime, setSelectedTime] = useState(() => {
        return dayjs(selectedDate).format('HH:mm')
    })
    const [selectedCategory, setSelectedCategory] = useState<
        string | undefined
    >()
    const [isFormValid, setIsFormValid] = useState(false)

    const [handleErrors, errors] = useErrors()

    const dispatch = useAppDispatch()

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
        const isTimeValid = selectedTime !== ''
        const isCategoryValid = !!selectedCategory

        setIsFormValid(isTitleValid && isTimeValid && isCategoryValid)
    }, [taskTitle, taskDescription, selectedTime, selectedCategory])

    const navigate = useNavigate()

    const handleCreateTask = useCallback(() => {
        // Task creation logic will go here
        const taskData: CreateTask = {
            title: taskTitle,
            description: taskDescription,
            expire_date: dateToStringFormat(selectedDate),
            time: selectedTime,
            category_id: selectedCategory!,
        }

        dispatch(createTask(taskData))
            .unwrap()
            .then(() => {
                navigate(-1)
            })
            .catch((error) => handleErrors(error))
        // Add code to dispatch a create task action here
    }, [
        taskTitle,
        taskDescription,
        selectedDate,
        selectedTime,
        selectedCategory,
        dispatch,
        navigate,
        handleErrors,
    ])

    return (
        <CreatePageLayout>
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
                <ErrorText>{errors.title}</ErrorText>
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
                <ErrorText>{errors.description}</ErrorText>
            </Box>
            <Typography align="center" variant="h6">
                Выберите категорию задачи
            </Typography>

            <CategoriesListComponent
                onSelectCategory={handleCategorySelect}
                disableDelete
                sx={{
                    justifyContent: 'center',
                    gap: '8px',
                }}
                mt={'11px'}
            />

            <ErrorText>{errors.category_id}</ErrorText>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '24px',
                    mt: '24px',
                }}
            >
                <DatePicker
                    selectedDate={selectedDate}
                    onDateChange={handleDateChange}
                />
                <TimeInput
                    initialTime={selectedTime}
                    onChange={handleTimeChange}
                />
            </Box>
            <ErrorText>{errors.expire_date}</ErrorText>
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
        </CreatePageLayout>
    )
}

export default TaskCreate

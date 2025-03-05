import { Box, Button, IconButton, TextField, Typography } from '@mui/material'
import { useState, useCallback } from 'react'

import CloseIcon from '@assets/icons/close-icon.svg?react'
import { CategoriesListComponent } from '@widgets/categoriesList/ui'
import DatePicker from '../datePicker/DatePicker'
import TimeInput from '../timeInput/TimeInput'

function TaskCreate() {
    const [selectedTime, setSelectedTime] = useState('')

    const handleTimeChange = useCallback((time: string) => {
        setSelectedTime(time)
        console.log('Selected time:', time)
    }, [])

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
                ></TextField>
                <TextField
                    sx={{
                        mt: '17px',
                    }}
                    placeholder="Описание"
                    color="secondary"
                    variant="outlined"
                    fullWidth
                    multiline
                ></TextField>
            </Box>
            <Typography align="center" variant="h5">
                Выберите категорию задачи
            </Typography>

            <CategoriesListComponent
                onSelectCategory={(id) => console.log(id)}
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
                <DatePicker />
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
                >
                    Создать задачу
                </Button>
            </Box>
        </Box>
    )
}

export default TaskCreate

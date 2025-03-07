import { ChangeEvent, useEffect, useState } from 'react'

import { Box, Button, Container, TextField, Typography } from '@mui/material'

import { CreatePageLayout } from '@shared/ui'
import HabitCategoriesList from '../habitCategoriesList/HabitCategoriesList'
import HabitCounter from '../habitCounter/HabitCounter'

function HabitCreate() {
    const [name, setName] = useState<string>()
    const [category, setCategory] = useState<string>()
    const [isAllFieldsFilled, setIsAllFieldsFilled] = useState(false)

    const onSelectCategory = (categoryId?: string) => {
        setCategory(categoryId)
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const target = e.target
        const value = target.value

        setName(value)
    }

    useEffect(() => {
        const isAllFieldsFilled = !!(name && category)

        setIsAllFieldsFilled(isAllFieldsFilled)
    }, [category, name])

    return (
        <CreatePageLayout>
            <Typography align="center" variant="h5">
                Создайте новую привычку
            </Typography>
            <Container>
                <TextField
                    sx={{ mt: '38px' }}
                    color="secondary"
                    variant="outlined"
                    placeholder="Название"
                    value={name}
                    onChange={handleChange}
                    fullWidth
                />

                <HabitCounter mt={'20px'} />

                <Typography mt={'24px'} align="center" variant="h6">
                    Выбирите иконку
                </Typography>

                <HabitCategoriesList
                    mt={'24px'}
                    onSelectCategory={onSelectCategory}
                />

                <Box
                    sx={{
                        mt: '40px',
                        display: 'flex',
                        justifyContent: 'center',
                    }}
                >
                    <Button
                        disabled={!isAllFieldsFilled}
                        sx={{
                            padding: '10px 70px !important',
                        }}
                        color="secondary"
                        variant="contained"
                    >
                        Создать привычку
                    </Button>
                </Box>
            </Container>
        </CreatePageLayout>
    )
}

export default HabitCreate

import { ChangeEvent, useCallback, useEffect, useState } from 'react'

import { Box, Button, Container, TextField, Typography } from '@mui/material'

import { CreatePageLayout } from '@shared/ui'
import HabitCategoriesList from '../habitCategoriesList/HabitCategoriesList'
import HabitCounter from '../habitCounter/HabitCounter'
import { useAppDispatch } from '@shared/lib/appHooks'
import { createHabit } from '@entities/habit/api'

import { useNavigate } from 'react-router'
import { useErrors } from '@shared/lib/apiHooks'
import ErrorText from '../errorText/ErrorText'

function HabitCreate() {
    const [name, setName] = useState<string>('')
    const [category, setCategory] = useState<string>()
    const [finalCount, setFinalCount] = useState<number>()
    const [isAllFieldsFilled, setIsAllFieldsFilled] = useState(false)

    const [handleErrors, errors] = useErrors()

    const dispatch = useAppDispatch()

    const onSelectCategory = (categoryId?: string) => {
        setCategory(categoryId)
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const target = e.target
        const value = target.value

        setName(value)
    }

    const onCountChange = useCallback((count: number) => {
        setFinalCount(count)
    }, [])

    const navigate = useNavigate()

    const handleCreate = useCallback(() => {
        if (isAllFieldsFilled) {
            dispatch(
                createHabit({
                    desired_number_of_injections: finalCount!,
                    icon: category!,
                    title: name,
                })
            )
                .unwrap()
                .then(() => navigate(-1))
                .catch((error) => handleErrors(error))
        }
    }, [
        isAllFieldsFilled,
        dispatch,
        finalCount,
        category,
        name,
        navigate,
        handleErrors,
    ])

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
                {errors.title ? <ErrorText>{errors.title}</ErrorText> : null}

                <HabitCounter onCountChange={onCountChange} mt={'20px'} />
                {errors.desired_number_of_injections ? (
                    <ErrorText>{errors.desired_number_of_injections}</ErrorText>
                ) : null}

                <Typography mt={'24px'} align="center" variant="h6">
                    Выбирите иконку
                </Typography>

                <HabitCategoriesList
                    mt={'24px'}
                    onSelectCategory={onSelectCategory}
                />
                {errors.icon ? <ErrorText>{errors.icon}</ErrorText> : null}

                <Box
                    sx={{
                        mt: '40px',
                        display: 'flex',
                        justifyContent: 'center',
                    }}
                >
                    <Button
                        disabled={!isAllFieldsFilled}
                        onClick={handleCreate}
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

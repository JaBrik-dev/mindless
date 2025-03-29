import { Box, Typography } from '@mui/material'

import Mood from '../mood/Mood'
import { CategoriesListComponent } from '@widgets/categoriesList/ui'
import NextButton from '../nextButton/NextButton'
import useTrackerData from '@pages/emotions-tracker/lib/tracker/useTrackerData'
import EmotionList from '../emotionList/EmotionList'
import { MiniRoundedInput } from '@shared/ui'
import dayjs from 'dayjs'
import { useState } from 'react'
import { AxiosError } from 'axios'
import { IResponseError } from '@shared/model'
import ErrorText from '../errorText/ErrorText'

interface IErrors {
    [key: string]: string[] | null
}

function SummaryScreen() {
    const {
        selectedEmotions,
        selectedMood,
        selectedCategory,
        setCategory,
        sendData,
    } = useTrackerData()

    const [errors, setErrors] = useState<IErrors>({
        date: null,
        mood_id: null,
        base_category_id: null,
        emotion_ids: null,
    })

    function handleSelectCategory(categoryId?: string) {
        setCategory(categoryId ?? null)
    }

    const handleSubmit = () => {
        sendData().catch((error: AxiosError<IResponseError>) => {
            if (error.response && error.response.data.errors) {
                setErrors(error.response.data.errors)
            }
        })
    }

    return (
        <Box paddingTop={'40px'}>
            {selectedMood ? <Mood mood={selectedMood} /> : null}
            {errors.mood_id ? <ErrorText>{errors.mood_id}</ErrorText> : null}
            <EmotionList m={'20px auto'} emotions={selectedEmotions} />
            {errors.emotion_ids ? (
                <ErrorText>{errors.emotion_ids}</ErrorText>
            ) : null}
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                }}
            >
                <MiniRoundedInput
                    disabled
                    sx={{
                        maxWidth: '98px',
                    }}
                    value={dayjs(new Date()).format('HH:mm')}
                />
            </Box>
            {errors.date ? <ErrorText>{errors.date}</ErrorText> : null}

            <Box mt={'32px'}>
                <Typography align="center" variant="h5">
                    Чем вы сейчас занимаетесь?
                </Typography>
                <CategoriesListComponent
                    disableDelete
                    onSelectCategory={handleSelectCategory}
                    sx={{
                        justifyContent: 'center',
                        gap: '8px',
                    }}
                    mt={'20px'}
                />
                {errors.base_category_id ? (
                    <ErrorText>{errors.base_category_id}</ErrorText>
                ) : null}
            </Box>
            <NextButton onClick={handleSubmit} disabled={!selectedCategory}>
                Внести
            </NextButton>
        </Box>
    )
}

export default SummaryScreen

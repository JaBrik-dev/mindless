import { Box, TextField, Typography } from '@mui/material'

import { IEmotion } from '@entities/emotion/model'
import { IMood } from '@entities/mood/model'

import goodIcon from '@assets/icons/moods/good.svg'
import Mood from '../mood/Mood'
import Emotion from '../emotion/Emotion'
import { CategoriesListComponent } from '@widgets/categoriesList/ui'
import NextButton from '../nextButton/NextButton'
import { useState } from 'react'

const emotions: IEmotion[] = [
    { label: 'Спокойствие', id: '1' },
    { label: 'Усталость', id: '2' },
    { label: 'Усталость', id: '3' },
]

const mood: IMood = {
    name: 'Отличное',
    color: '#FF9600',
    id: 'good',
    icon: goodIcon,
}

function SummaryScreen() {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(
        null
    )

    const emotionItems = emotions.map((emotion) => {
        return (
            <Emotion
                key={emotion.id}
                emotion={{ ...emotion, isActive: true }}
            />
        )
    })

    function handleSelectCategory(categoryId?: string) {
        setSelectedCategory(categoryId ?? null)
    }

    return (
        <Box paddingTop={'40px'}>
            <Mood mood={{ ...mood, isActive: true }} />
            <Box
                sx={{
                    width: '80%',
                    gap: '12px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    margin: '20px auto',
                }}
            >
                {emotionItems}
            </Box>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                }}
            >
                <TextField
                    color="secondary"
                    disabled
                    sx={{
                        maxWidth: '98px',
                        '& .MuiInputBase-input': {
                            padding: '4px 16px',
                        },
                    }}
                    variant="outlined"
                    value={'12:00'}
                />
            </Box>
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
            </Box>
            <NextButton disabled={!selectedCategory}>Внести</NextButton>
        </Box>
    )
}

export default SummaryScreen

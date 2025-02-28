import { Box, Typography } from '@mui/material'

// import { IEmotion } from '@entities/emotion/model'
import Mood from '../mood/Mood'
// import Emotion from '../emotion/Emotion'
import { CategoriesListComponent } from '@widgets/categoriesList/ui'
import NextButton from '../nextButton/NextButton'
import useTrackerData from '@pages/emotions-tracker/lib/tracker/useTrackerData'
import EmotionList from '../emotionList/EmotionList'
import { MiniRoundedInput } from '@shared/ui'

// const emotions: IEmotion[] = [
//     { label: 'Спокойствие', id: '1' },
//     { label: 'Усталость', id: '2' },
//     { label: 'Усталость', id: '3' },
// ]

function SummaryScreen() {
    const {
        selectedEmotions,
        selectedMood,
        selectedCategory,
        setCategory,
        sendData,
    } = useTrackerData()

    function handleSelectCategory(categoryId?: string) {
        setCategory(categoryId ?? null)
    }

    return (
        <Box paddingTop={'40px'}>
            {selectedMood ? <Mood mood={selectedMood} /> : null}
            <EmotionList m={'20px auto'} emotions={selectedEmotions} />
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
            <NextButton onClick={() => sendData()} disabled={!selectedCategory}>
                Внести
            </NextButton>
        </Box>
    )
}

export default SummaryScreen

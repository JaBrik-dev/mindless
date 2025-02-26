import { Box } from '@mui/material'
import EmotionComponent from '../emotionComponent/EmotionComponent'
import { IMoods } from '@entities/mood/model'

interface IProps {
    moods: IMoods
}

function MoodList({ moods }: IProps) {
    const { sad, terrible, good, normal } = moods

    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            <EmotionComponent
                value={terrible.percents}
                color={terrible.color}
            />
            <Box
                sx={{
                    position: 'relative',
                }}
            >
                <EmotionComponent
                    sx={{
                        marginLeft: 'auto',
                        marginTop: '10px',
                        marginBottom: '4px',
                    }}
                    value={sad.percents}
                    color={sad.color}
                />
                <EmotionComponent
                    sx={{
                        marginRight: 'auto',
                    }}
                    value={good.percents}
                    color={good.color}
                />
            </Box>
            <EmotionComponent
                sx={{
                    marginTop: '19px',
                }}
                value={normal.percents}
                color={normal.color}
            />
        </Box>
    )
}

export default MoodList

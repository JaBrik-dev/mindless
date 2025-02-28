import { Box } from '@mui/material'
import Emotion from '../emotion/Emotion'

import { IEmotion } from '@entities/emotion/model'

interface IProps {
    emotions: IEmotion[]
    onEmotionClick?: (emotionId: string) => void
}

function EmotionList({ onEmotionClick: onEmotionClick, emotions }: IProps) {
    const emotionItems = emotions.map((emotion) => {
        return (
            <Emotion
                onClick={onEmotionClick}
                emotion={{ ...emotion, isActive: true }}
            />
        )
    })

    return (
        <Box
            sx={{
                width: '80%',
                gap: '12px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexWrap: 'wrap',
                margin: '0 auto',
            }}
        >
            {emotionItems}
        </Box>
    )
}

export default EmotionList

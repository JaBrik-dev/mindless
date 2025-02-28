import { Box, BoxProps } from '@mui/material'
import Emotion from '../emotion/Emotion'

import ClickableEmotion from '@pages/emotions-tracker/model/ClickableEmotion.type'

interface IProps extends BoxProps {
    emotions: ClickableEmotion[]
    onEmotionClick?: (emotionId: string) => void
}

function EmotionList({
    onEmotionClick: onEmotionClick,
    emotions,
    sx,
    ...props
}: IProps) {
    const emotionItems = emotions.map((emotion) => {
        return (
            <Emotion
                key={emotion.id}
                onClick={onEmotionClick}
                emotion={emotion}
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
                ...sx,
            }}
            {...props}
        >
            {emotionItems}
        </Box>
    )
}

export default EmotionList

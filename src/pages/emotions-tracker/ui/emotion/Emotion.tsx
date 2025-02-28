import { alpha } from '@mui/material'
import ClickableEmotion from '@pages/emotions-tracker/model/ClickableEmotion.type'

import { ChipComponent } from '@shared/ui'

interface IProps {
    emotion: ClickableEmotion
    onClick?: (emotionId: string) => void
}

function Emotion({ emotion, onClick }: IProps) {
    return (
        <>
            <ChipComponent
                isActive={emotion.isActive}
                label={emotion.label}
                contrastColor={'#FFF'}
                activeColor={`linear-gradient(0deg, ${alpha(
                    '#FF9600',
                    1
                )} 0%, ${alpha('#FF9600', 0.7)} 100%)`}
                onClick={onClick ? () => onClick(emotion.id) : undefined}
            />
        </>
    )
}

export default Emotion

import { alpha } from '@mui/material'
import useTrackerData from '@pages/emotions-tracker/lib/tracker/useTrackerData'
import ClickableEmotion from '@pages/emotions-tracker/model/ClickableEmotion.type'

import { ChipComponent } from '@shared/ui'

interface IProps {
    emotion: ClickableEmotion
    onClick?: (emotionId: string) => void
}

function Emotion({ emotion, onClick }: IProps) {
    const { selectedMood } = useTrackerData()

    return (
        <>
            <ChipComponent
                isActive={emotion.isActive}
                label={emotion.label}
                contrastColor={'#FFF'}
                activeColor={`linear-gradient(0deg, ${alpha(
                    selectedMood?.color ?? '#FFF',
                    1
                )} 0%, ${alpha(selectedMood?.color ?? '#FFF', 0.7)} 100%)`}
                onClick={onClick ? () => onClick(emotion.id) : undefined}
            />
        </>
    )
}

export default Emotion

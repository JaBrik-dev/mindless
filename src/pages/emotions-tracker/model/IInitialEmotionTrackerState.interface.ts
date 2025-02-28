import ClickableEmotion from './ClickableEmotion.type'
import ClickableMood from './ClickableMood.type'

interface IInitialEmotionTrackerState {
    currScreenNum: number
    selectedMood: ClickableMood | null
    selectedEmotions: ClickableEmotion[]
    selectedCategory: string | null
}

export default IInitialEmotionTrackerState

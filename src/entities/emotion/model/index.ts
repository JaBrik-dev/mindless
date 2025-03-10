import IEmotionContainer from './IEmotionContainer.interface'
import IEmotion from './IEmotion.interface'
import emotions from './emotionsSlice'
import * as emotionsSelectors from './selectors'
import { setEmotionsStatus } from './emotionsSlice'

export type { IEmotionContainer, IEmotion }

export {
    emotions,
    emotionsSelectors,
    setEmotionsStatus
}
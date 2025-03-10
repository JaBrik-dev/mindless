import { IEmotion } from '@entities/emotion/@x/emotionContainer'

interface IEmotionContainer extends IEmotion {
    value: number
    colors: string[]
}

export default IEmotionContainer

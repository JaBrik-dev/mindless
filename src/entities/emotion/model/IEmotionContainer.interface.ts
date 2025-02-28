import IEmotion from './IEmotion.interface'

interface IEmotionContainer extends IEmotion {
    value: number
    colors: string[]
}

export default IEmotionContainer

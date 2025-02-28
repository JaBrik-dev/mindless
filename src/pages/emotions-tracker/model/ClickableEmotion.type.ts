import { IEmotion } from '@entities/emotion/model'
import IClickable from './IClickable.interface'

type ClickableEmotion = IEmotion & IClickable

export default ClickableEmotion

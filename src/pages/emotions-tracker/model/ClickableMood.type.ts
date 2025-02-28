import { IMood } from '@entities/mood/model'
import IClickable from './IClickable.interface'

type ClickableMood = IMood & IClickable

export default ClickableMood

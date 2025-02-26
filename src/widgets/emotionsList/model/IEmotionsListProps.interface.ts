import { IEmotion } from '@entities/emotion/model'

import { BoxProps } from '@mui/material'

interface IEmotionListProps extends BoxProps {
    emotions: IEmotion[]
    itemHeight?: string
    maxItemWidth?: string
    emotionsGap?: string
    labelPlaceSide?: 'up' | 'down'
    itemFontWeight?: number
}

export default IEmotionListProps

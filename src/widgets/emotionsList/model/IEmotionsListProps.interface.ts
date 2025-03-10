import { IEmotionContainer } from '@entities/emotionContainer/model'

import { BoxProps } from '@mui/material'

interface IEmotionListProps extends BoxProps {
    emotions: IEmotionContainer[]
    itemHeight?: string
    maxItemWidth?: string
    emotionsGap?: string
    labelPlaceSide?: 'up' | 'down'
    itemFontWeight?: number
}

export default IEmotionListProps

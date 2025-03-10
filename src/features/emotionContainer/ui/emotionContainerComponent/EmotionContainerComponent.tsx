import { useEffect, useState } from 'react'

import { ICapacityComponentProps } from '@shared/model'
import { IEmotionContainer } from '@entities/emotionContainer/model'

import { CapacityComponent } from '@shared/ui'

interface IProps extends Omit<ICapacityComponentProps, 'color' | 'value'> {
    colors: string[]
    value: number
    id?: string
    label?: string
}

function getGradientColors(colors: string[]) {
    if (colors.length > 1) {
        const gradientColors = colors.reduce((prevColor, currColor, index) => {
            const comma = index < colors.length - 1 ? ',' : ''

            return `${prevColor} ${currColor} ${
                (index / (colors.length - 1)) * 100
            }%${comma}`
        }, '')

        return gradientColors
    }

    return []
}

function EmotionContainerComponent({ colors, value, id, label, ...props }: IProps) {
    const gradientColor =
        colors.length > 1
            ? `linear-gradient(${getGradientColors(colors)})`
            : colors[0]

    const [volumeValue, setVolumeValue] = useState(0)

    useEffect(() => {
        setTimeout(() => {
            setVolumeValue(value)
        }, 100)
    }, [value])

    return (
        <CapacityComponent
            {...props}
            color={gradientColor ?? 'transparent'}
            value={volumeValue}
        />
    )
}

export default EmotionContainerComponent
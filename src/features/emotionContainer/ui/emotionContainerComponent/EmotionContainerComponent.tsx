import { useEffect, useState } from 'react'

import { ICapacityComponentProps } from '@shared/model'

import { CapacityComponent } from '@shared/ui'
import { getGradientFromColors } from '@shared/lib/colors'

interface IProps extends Omit<ICapacityComponentProps, 'color' | 'value'> {
    colors: string[]
    value: number
    id?: string
    label?: string
}

function EmotionContainerComponent({
    colors,
    value,
    id,
    label,
    ...props
}: IProps) {
    const gradientColor =
        colors.length > 1
            ? `linear-gradient(${getGradientFromColors(colors)})`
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

import { VolumeSliderElement, VolumeTracker } from './styles'
import { ICapacityComponentProps } from '@shared/model'

function CapacityComponent({
    value,
    color,
    height,
    width,
    ...props
}: ICapacityComponentProps) {
    return (
        <VolumeSliderElement
            {...props}
            height={height ?? 132}
            width={width ?? 44}
        >
            <VolumeTracker
                style={{
                    height: `${value}%`,
                }}
                sx={{ background: color }}
            />
        </VolumeSliderElement>
    )
}

export default CapacityComponent

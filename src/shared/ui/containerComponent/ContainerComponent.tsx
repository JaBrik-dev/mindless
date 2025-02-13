import { checkNumberRange } from '@shared/lib/typeGuards'

import { VolumeSliderElement, VolumeTracker } from './styles'

interface ITracker {
    color: string
    value: number
}

interface IProps {
    values: ITracker[]
}

function ContainerComponent({ values }: IProps) {
    const trackers = values.map(({ color, value }, i) => {
        function isValueInRange(value: number) {
            return checkNumberRange(value, 0, 100)
        }

        const prevTracker = values[i - 1]

        return (
            <VolumeTracker
                key={i}
                style={{
                    display: 'absolute',
                    bottom:
                        prevTracker && isValueInRange(prevTracker.value)
                            ? `${prevTracker.value}%`
                            : '0',
                    height: isValueInRange(value) ? `${value}%` : undefined,
                    transition: 'height 0.2s, background-color .5s',
                    //   isMouseDown || isTouchStart
                    //     ? "background-color .5s"
                }}
                sx={{ backgroundColor: color }}
            />
        )
    })

    return (
        <VolumeSliderElement height={132} width={44}>
            {trackers}
        </VolumeSliderElement>
    )
}

export default ContainerComponent

import { Box } from '@mui/material'
import { GaugeComponent } from '@shared/ui'

import { IHabit } from '@entities/habit/model'
import { useMemo } from 'react'

import SVG from 'react-inlinesvg'

interface IProps {
    habit: IHabit
    width: number
    height: number
}

function HabitProgressComponent({ habit, width, height }: IProps) {
    const percentage = useMemo(() => {
        const percentage = Math.round(
            (habit.finalCount / 100) * habit.currentCount * 100
        )

        return percentage
    }, [habit])

    return (
        <Box
            sx={{
                position: 'relative',
            }}
            width={width}
            height={height}
        >
            <GaugeComponent
                text={({ value }) => `${value}%`}
                transformText="translate(0px, 13%)"
                value={percentage}
                fillColor={habit.color}
                width={width}
                height={height}
            />
            <Box
                sx={{
                    position: 'absolute',
                    top: '45%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    color: habit.color,
                    fontSize: width ? Math.floor(width / 4) : null,
                    '& > svg': {
                        fontSize: 'inherit',
                    },
                }}
            >
                <SVG src={habit.icon}></SVG>
            </Box>
        </Box>
    )
}

export default HabitProgressComponent

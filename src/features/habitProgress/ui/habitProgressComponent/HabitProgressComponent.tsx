import { Box } from '@mui/material'
import { GaugeComponent } from '@shared/ui'

import { IHabit } from '@entities/habit/api/types'

interface IProps {
    habit: IHabit
    width: number
    height: number
}

function HabitProgressComponent({ habit, width, height }: IProps) {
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
                value={habit.percentage}
                fillColor={habit.color}
            />
            <Box
                sx={{
                    position: 'absolute',
                    top: '45%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    color: habit.color,
                    fontSize: width ? Math.floor(width / 4) : null,
                }}
            >
                {habit.icon}
            </Box>
        </Box>
    )
}

export default HabitProgressComponent

import { Box } from '@mui/material'
import { GaugeComponent } from '@shared/ui'

import { IHabit } from '@entities/habit/model'
import { memo, useMemo } from 'react'

import SVG from 'react-inlinesvg'
import { isEqual } from 'lodash'

interface IProps {
    habit: IHabit
    width: number
    height: number
}

const HabitProgressComponent = memo(
    ({ habit, width, height }: IProps) => {
        const percentage = useMemo(() => {
            const percentage = habit.desired_number_of_injections
                ? Math.round(
                      (habit.current_number_of_injections /
                          habit.desired_number_of_injections) *
                          100
                  )
                : 100 * (habit.current_number_of_injections + 1)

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
    },
    (prevProps, nextProps) => {
        return isEqual(prevProps.habit, nextProps.habit)
    }
)

export default HabitProgressComponent

import { alpha, Box, Checkbox, CheckboxProps, Typography } from '@mui/material'
import SVG from 'react-inlinesvg'

import ClickableMood from '@pages/emotions-tracker/model/ClickableMood.type'

interface IProps extends Omit<CheckboxProps, 'onClick'> {
    mood: ClickableMood
    onClick?: (moodId: string) => void
}

const moodSize = '98px'

function Mood({ mood, onClick, ...props }: IProps) {
    console.log(mood.color)

    return (
        <Box
            sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column',
                [`#${mood.id}-mood_gradient`]: {
                    '--color-stop': mood.color,
                    '--color-bot': alpha(mood.color, 0.7),
                },
            }}
        >
            {onClick ? (
                <Checkbox
                    {...props}
                    onClick={() => {
                        onClick(mood.id)
                    }}
                    checked={mood.isActive}
                    checkedIcon={<SVG fontSize={moodSize} src={mood.icon} />}
                    icon={
                        <SVG
                            fontSize={moodSize}
                            opacity={'0.7'}
                            src={mood.icon}
                        />
                    }
                />
            ) : (
                <SVG fontSize={moodSize} src={mood.icon} />
            )}
            <Typography align="center">{mood.name}</Typography>
        </Box>
    )
}

export default Mood

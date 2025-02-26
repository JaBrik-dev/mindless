import { alpha, SxProps, Typography } from '@mui/material'
import useEmotionMinMaxSize from '@pages/emotions/lib/emotions/useEmotionMinMaxSize'
import RoundedComponent from '@shared/ui/roundedComponent/RoundedComponent'

interface IProps {
    value: number
    color: string
    sx?: SxProps
}

function EmotionComponent({ value, color, sx }: IProps) {
    const [emotionMinSize, emotionMaxSize] = useEmotionMinMaxSize()

    const emotionSize =
        (value * (emotionMaxSize - emotionMinSize)) / 100 + emotionMinSize
    // const emotionFinalSize =
    //     emotionSize <= emotionMaxSize / 7 ? emotionMaxSize / 7 : emotionSize
    const bgColor = `linear-gradient(0deg, ${alpha(color, 1)} 0%, ${alpha(
        color,
        0.7
    )} 100%)`

    return (
        <RoundedComponent
            sx={{
                ...sx,
                background: bgColor,
            }}
            width={emotionSize}
            height={emotionSize}
            fontSize={emotionSize}
        >
            <Typography
                color="primary"
                fontWeight={700}
                sx={{
                    fontSize: '0.2em',
                }}
            >{`${value}%`}</Typography>
        </RoundedComponent>
    )
}

export default EmotionComponent

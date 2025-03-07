import {
    Gauge,
    gaugeClasses,
    /* GaugeContainerProps, */ GaugeProps,
} from '@mui/x-charts'

// const settings = {
//     width: 200,
//     height: 200,
//     value: 60,
// }
// import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline'
// import { Box } from '@mui/material'

interface IProps extends GaugeProps {
    fillColor?: string
    transformText?: string
}

function GaugeComponent({
    fillColor,
    sx,
    width,
    transformText,
    height,
    children,
    ...props
}: IProps) {
    return (
        <Gauge
            {...props}
            sx={(theme) => {
                const color = fillColor ?? theme.palette.secondary.main

                return {
                    ...sx,
                    [`& .${gaugeClasses.valueText}`]: {
                        fontSize: width ? Math.floor(width / 6) : null,
                        fontFamily: theme.typography.fontFamily,
                        '& text': {
                            fill: color,
                        },
                        transform: transformText,
                    },
                    [`& .${gaugeClasses.valueArc}`]: {
                        fill: color,
                    },
                    [`& .${gaugeClasses.referenceArc}`]: {
                        fill: theme.palette.secondary.dark,
                    },
                }
            }}
            width={width}
            height={height}
        >
            {children}
        </Gauge>
    )
}

export default GaugeComponent

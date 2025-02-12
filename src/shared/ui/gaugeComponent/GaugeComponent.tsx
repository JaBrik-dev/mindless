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
        // <Box
        //     sx={{
        //         position: 'relative',
        //     }}
        //     width={width}
        //     height={height}
        // >
        // {/* <GaugeContainer
        //     {...props}

        //     value={30}
        // >
        //     <GaugeValueText />
        //     <GaugeReferenceArc />
        //     <GaugeValueArc />
        // </GaugeContainer> */}
        <Gauge
            {...props}
            sx={(theme) => {
                const color = fillColor ?? theme.palette.secondary.main

                console.log(sx)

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
                        fill: theme.palette.text.disabled,
                    },
                }
            }}
            width={width}
            height={height}
            // text={({ value }) => `${value}%`}
        >
            {children}
        </Gauge>
        // <Box
        //     sx={{
        //         position: 'absolute',
        //         top: '45%',
        //         left: '50%',
        //         transform: 'translate(-50%, -50%)',
        //         fontSize: width ? Math.floor(width / 4) : null,
        //     }}
        // >
        //     <RemoveCircleOutlineIcon
        //         sx={{
        //             fontSize: 'inherit',
        //         }}
        //     />
        // </Box>
        // </Box>
    )
}

export default GaugeComponent

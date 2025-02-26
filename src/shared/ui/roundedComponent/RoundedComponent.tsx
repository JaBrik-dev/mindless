import { Box, BoxProps, useTheme } from '@mui/material'

interface IProps extends BoxProps {
    bgColor?: string
    textColor?: string
}

function RoundedComponent({
    sx,
    // bgColor,
    children,
    textColor,
    ...props
}: IProps) {
    const theme = useTheme()

    return (
        <Box
            {...props}
            sx={{
                ...sx,
                borderRadius: '100% !important',
                // minWidth: '68px',
                // minHeight: '68px',
                // fontSize: '40px',
                color: textColor ?? theme.palette.secondary.main,
                boxShadow: `0px 0px 4px -2px #000000`,
                // background: bgColor ?? 'transparent',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            {children}
        </Box>
    )
}

export default RoundedComponent

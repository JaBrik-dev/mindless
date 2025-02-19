import { ButtonBase, ButtonBaseProps, useTheme } from '@mui/material'

interface IProps extends ButtonBaseProps {
    activeColor?: string
    isActive?: boolean
}

function RoundedButton({
    activeColor,
    isActive,
    children,
    sx,
    ...props
}: IProps) {
    const theme = useTheme()

    return (
        <ButtonBase
            {...props}
            sx={{
                ...sx,
                borderRadius: '40px !important',
                minWidth: '68px',
                minHeight: '68px',
                fontSize: '40px',
                color: isActive
                    ? theme.palette.primary.main
                    : theme.palette.secondary.main,
                boxShadow: `0px 0px 4px -2px #000000`,
                background: isActive ? activeColor : 'transparent',
            }}
        >
            {children}
        </ButtonBase>
    )
}
export default RoundedButton

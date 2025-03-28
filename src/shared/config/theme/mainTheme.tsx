import { alpha, createTheme } from '@mui/material'
import { isKeyInObject } from '@shared/lib/typescriptGuards'

import CloseIcon from '@assets/icons/close-icon.svg?react'

const mainTheme = createTheme({
    breakpoints: {
        values: {
            smallMobile: 375,
            mobile: 450,
            tablet: 600,
            desktop: 950,
        },
    },
    palette: {
        primary: { main: '#FFF' },
        secondary: { main: '#343333', light: '#b576c4', dark: '#ececec' },
        error: { main: '#da0f13' },
        text: { disabled: '#555555' },
        background: {
            default: '#FFF',
        },
    },
    typography: {
        fontFamily: ['Nunito', 'Roboto', 'Arial', 'sans-serif'].join(','),
        h5: {
            letterSpacing: 0,
            fontWeight: 700,
        },
        h6: {
            fontWeight: 700,
            fontSize: '16px',
        },
    },
    components: {
        MuiChip: {
            defaultProps: {
                deleteIcon: <CloseIcon />,
            },
            styleOverrides: {
                filled: ({ theme, ownerState }) => {
                    let color = theme.palette.primary.main

                    if (isKeyInObject(ownerState.color, theme.palette)) {
                        color = theme.palette[ownerState.color].main
                    }

                    return {
                        background: `${color} !important`,
                    }
                },
                root: ({ ownerState, theme }) => {
                    let color = theme.palette.primary.main
                    const deleteIconColor = '#FFF'

                    if (isKeyInObject(ownerState.color, theme.palette)) {
                        color = theme.palette[ownerState.color].main
                    }

                    const contrastColor = theme.palette.getContrastText(color)

                    return {
                        padding: '12px 16px',
                        //     paddingTop: '12px',
                        // paddingBottom: '12px',
                        height: 'auto',
                        '& .MuiChip-icon': {
                            color: contrastColor,
                            padding: '0',
                            margin: '0',
                            marginRight: '8px',
                            fontSize: '1.2rem',
                        },
                        '&.MuiChip-root': {
                            borderRadius: '12px',
                            fontWeight: 700,
                            borderColor: 'transparent',
                            boxShadow: `0px 0px 4px -2px #000000`,
                            color: contrastColor,
                            '&:hover': {
                                backgroundColor: 'inherit',
                            },
                        },
                        '& .MuiChip-deleteIcon': {
                            color: deleteIconColor,
                            position: 'absolute',
                            top: '-10px',
                            right: '-13px',
                            borderRadius: '100%',
                            boxShadow: `0px 0px 4px -2px #000000`,
                            borderColor: 'transparent',
                            background: deleteIconColor,
                            '&:hover': {
                                color: deleteIconColor,
                            },
                        },
                        '& .MuiChip-label': {
                            padding: '0',
                        },
                    }
                },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: ({ ownerState, theme }) => {
                    const color = ownerState.color
                        ? theme.palette[ownerState.color]?.main
                        : theme.palette.primary.main

                    const textFieldStyles = {
                        filled: {
                            '& .MuiInputBase-root': {
                                color: theme.palette.getContrastText(color),
                                backgroundColor: `${color} !important`,
                                padding: ownerState.multiline
                                    ? '23.5px 16px'
                                    : '0px',
                                '&:hover': {
                                    backgroundColor: color,
                                },
                                '&:after, &:before': {
                                    display: 'none',
                                },
                            },
                        },
                        outlined: {
                            '& .MuiInputBase-input': {
                                padding: ownerState.multiline
                                    ? '25.5px 16px'
                                    : '12px 16px',
                            },
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: 'transparent !important',
                            },
                        },
                        general: {
                            '&.Mui-focused': {
                                borderColor: `transparent !important`,
                            },
                            '& .MuiInputBase-root': {
                                color: color,
                                borderColor: 'transparent !important',
                                borderRadius: '12px',
                                fontWeight: 700,
                                boxShadow: `0px 0px 5px -3px #000000`,
                            },
                            '& .MuiInputBase-input': {
                                textAlign: 'center',
                                padding: '12px 16px',
                            },
                        },
                    }

                    const variant = ownerState.variant

                    if (isKeyInObject(variant, textFieldStyles)) {
                        return {
                            ...textFieldStyles[variant],
                            ...textFieldStyles.general,
                        }
                    } else {
                        return textFieldStyles.general
                    }
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: ({ ownerState, theme }) => {
                    let color = theme.palette.primary.main

                    if (isKeyInObject(ownerState.color, theme.palette)) {
                        color = theme.palette[ownerState.color].light
                    }

                    const buttonStyles = {
                        contained: {
                            background: `linear-gradient(60deg, ${alpha(
                                '#4397CC',
                                1
                            )} 6%, ${alpha(color, 1)} 63%)`,
                        },
                        general: {
                            border: 'none',
                            borderRadius: '12px',
                            textTransform: 'initial',
                            color: theme.palette.getContrastText(color),
                            fontSize: '16px',
                            padding: '10px 0px',
                        },
                        outlined: {
                            boxShadow: '0px 0px 5px -3px #000000',
                            padding: '0',
                        },
                    }

                    const variant = ownerState.variant

                    if (isKeyInObject(variant, buttonStyles)) {
                        return {
                            '&.MuiButtonBase-root': {
                                ...buttonStyles.general,
                                ...buttonStyles[variant],
                            },
                        }
                    } else {
                        return {
                            '&.MuiButtonBase-root': buttonStyles.general,
                        }
                    }
                },
            },
        },
        MuiDialog: {
            styleOverrides: {
                root: {
                    '& .MuiPaper-root': {
                        borderRadius: '12px',
                    },
                    '& .MuiDialogContent-root': {
                        padding: '47px 16px',
                        paddingBottom: '23px',
                    },
                },
            },
        },
    },
})

export default mainTheme

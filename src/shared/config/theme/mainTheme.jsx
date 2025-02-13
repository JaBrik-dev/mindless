import { alpha, createTheme, getButtonBaseUtilityClass } from '@mui/material'
import { isKeyInObject } from '@shared/lib/typeGuards'

import CloseIcon from '@assets/icons/close-icon.svg?react'

const mainTheme = createTheme({
    palette: {
        primary: { main: '#FFF' },
        secondary: { main: '#000000', light: '#b576c4' },
        error: { main: '#da0f13' },

        text: { disabled: '#ececec' },
    },
    typography: {
        fontFamily: ['Nunito', 'Roboto', 'Arial', 'sans-serif'].join(','),
    },
    components: {
        MuiChip: {
            defaultProps: {
                deleteIcon: <CloseIcon />,
            },
            styleOverrides: {
                root: ({ ownerState, theme }) => {
                    let color = theme.palette.primary.main
                    const deleteIconColor = '#FFF'

                    if (isKeyInObject(ownerState.color, theme.palette)) {
                        color = theme.palette[ownerState.color].main
                    }

                    const contrastColor = theme.palette.getContrastText(color)

                    const chipStyles = {
                        filled: {
                            '&.MuiChip-filled': {
                                background: `linear-gradient(0deg, ${alpha(
                                    color,
                                    1
                                )} 24%, ${alpha(color, 0.5)} 100%)`,
                            },
                        },
                        general: {
                            '& .MuiChip-icon': {
                                color: contrastColor,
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
                                '&:hover': {
                                    color: deleteIconColor,
                                },
                            },
                            '& .MuiChip-label': {
                                padding: '0px 12px',
                            },
                        },
                    }

                    const variant = ownerState.variant

                    if (isKeyInObject(variant, chipStyles)) {
                        return {
                            ...chipStyles[variant],
                            ...chipStyles.general,
                        }
                    } else {
                        return chipStyles.general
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
                    const color = ownerState.color
                        ? theme.palette[ownerState.color]?.light
                        : theme.palette.primary.main

                    const buttonStyles = {
                        contained: {
                            '&.MuiButtonBase-root': {
                                color: theme.palette.getContrastText(color),
                                // color: 'red',
                                // background: `linear-gradient(50deg, ${alpha(
                                //     color,
                                //     1
                                // )} 24%, ${alpha(color, 0.8)} 100%)`,
                                background: `linear-gradient(60deg, ${alpha(
                                    '#4397CC',
                                    1
                                )} 6%, ${alpha(color, 1)} 63%)`,
                                borderRadius: '12px',
                                textTransform: 'initial',
                                fontSize: '16px',
                                padding: '16px 60px',
                                // padding: ownerState.multiline
                                //     ? '23.5px 16px'
                                //     : '0px',
                                // '&:hover': {
                                //     backgroundColor: color,
                                // },
                                // '&:after, &:before': {
                                //     display: 'none',
                                // },
                            },
                        },
                        // outlined: {
                        //     '& .MuiInputBase-input': {
                        //         padding: ownerState.multiline
                        //             ? '25.5px 16px'
                        //             : '12px 16px',
                        //     },
                        //     '& .MuiOutlinedInput-notchedOutline': {
                        //         borderColor: 'transparent !important',
                        //     },
                        // },
                        general: {},
                    }

                    const variant = ownerState.variant

                    if (isKeyInObject(variant, buttonStyles)) {
                        return {
                            ...buttonStyles[variant],
                            ...buttonStyles.general,
                        }
                    } else {
                        return buttonStyles.general
                    }
                },
            },
        },
    },
})

export default mainTheme

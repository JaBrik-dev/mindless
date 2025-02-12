import { alpha, createTheme } from '@mui/material'
import { isKeyInObject } from '@shared/lib/typeGuards'

import CloseIcon from '@assets/icons/close-icon.svg?react'

const mainTheme = createTheme({
    palette: {
        primary: { main: '#FFF' },
        secondary: { main: '#FFF' },
        error: { main: '#da0f13' },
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
                        outlined: {
                            // '&.MuiChip-root': {
                            //     borderRadius: '12px',
                            //     fontWeight: 700,
                            //     borderColor: 'transparent',
                            //     boxShadow: `0px 0px 4px -2px #000000`,
                            //     color: contrastColor,
                            //     '&:hover': {
                            //         backgroundColor: 'inherit',
                            //     },
                            // },
                            // '& .MuiChip-icon': {
                            //     color: contrastColor,
                            // },
                        },
                        filled: {
                            '&.MuiChip-filled': {
                                // borderRadius: '12px',
                                // fontWeight: 700,
                                // borderColor: 'transparent',
                                // padding: '0px 12px',
                                background: `linear-gradient(0deg, ${alpha(
                                    color,
                                    1
                                )} 24%, ${alpha(color, 0.5)} 100%)`,
                                // boxShadow: `0px 0px 4px -2px #000000`,
                                // '& .MuiChip-deleteIcon': {
                                //     color: deleteIconColor,
                                //     position: 'absolute',
                                //     top: '-10px',
                                //     right: '-13px',
                                // },
                                // '& .MuiChip-deleteIcon:hover': {
                                //     color: deleteIconColor,
                                // },
                            },
                        },
                    }

                    const variant = ownerState.variant

                    if (isKeyInObject(variant, chipStyles)) {
                        return {
                            ...chipStyles[variant],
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
                        }
                    } else {
                        return {}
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
                            '&.Mui-focused': {
                                backgroundColor: `${color} !important`,
                                outlite: 'none',
                            },
                            '& .MuiInputBase-root': {
                                color: theme.palette.getContrastText(color),
                                backgroundColor: `${color} !important`,
                                border: `1px solid ${color}`,
                                borderRadius: '12px',
                                padding: ownerState.multiline
                                    ? '23.5px 16px'
                                    : '0px',
                                fontWeight: 700,
                                '&:hover': {
                                    backgroundColor: color,
                                },
                                '&:after, &:before': {
                                    display: 'none',
                                },
                            },
                            '& .MuiInputBase-input': {
                                textAlign: 'center',
                                padding: '12px 16px',
                            },
                        },
                        outlined: {
                            '&.Mui-focused': {
                                borderColor: `${color} !important`,
                            },
                            '& .MuiInputBase-root': {
                                color: color,
                                borderColor: color,
                                borderRadius: '12px',
                                fontWeight: 700,
                            },
                            '& .MuiInputBase-input': {
                                textAlign: 'center',
                                padding: ownerState.multiline
                                    ? '25.5px 16px'
                                    : '12px 16px',
                            },
                            '& .MuiOutlinedInput-notchedOutline': {
                                borderColor: color,
                                borderWidth: '2px',
                            },
                        },
                    }

                    const variant = ownerState.variant

                    if (isKeyInObject(variant, textFieldStyles)) {
                        return textFieldStyles[variant]
                    } else {
                        return {}
                    }
                },
            },
        },
    },
})

export default mainTheme

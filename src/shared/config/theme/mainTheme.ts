import { createTheme } from '@mui/material'

const mainTheme = createTheme({
    palette: {
        primary: { main: '#000000' },
    },
    typography: {
        fontFamily: ['Nunito', 'Roboto', 'Arial', 'sans-serif'].join(','),
    },
    components: {
        MuiTextField: {
            styleOverrides: {
                root: ({ ownerState, theme }) => {
                    const color = ownerState.color
                        ? theme.palette[ownerState.color]?.main
                        : theme.palette.primary.main

                    switch (ownerState.variant) {
                        case 'filled':
                            return {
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
                            }
                        case 'outlined':
                            return {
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
                            }
                        default:
                            return {}
                    }
                },
            },
        },
    },
})

export default mainTheme

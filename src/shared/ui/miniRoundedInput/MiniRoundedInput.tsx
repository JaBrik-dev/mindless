import { TextField, TextFieldProps } from '@mui/material'

function MiniRoundedInput({ sx, ...props }: TextFieldProps) {
    return (
        <TextField
            color="secondary"
            sx={{
                '& .MuiInputBase-input': {
                    padding: '4px 16px',
                    fontWeight: '400',
                    fontSize: '14px',
                },
                '& .MuiInputBase-root': {
                    borderRadius: '16px',
                },
                ...sx,
            }}
            variant="outlined"
            {...props}
        />
    )
}

export default MiniRoundedInput

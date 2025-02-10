import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import '@fontsource/nunito/700.css'

import { ThemeProvider } from '@emotion/react'
import { mainTheme } from './theme'
import { TextField } from '@mui/material'

function App() {
    return (
        <ThemeProvider theme={mainTheme}>
            <TextField
                fullWidth
                variant="outlined"
                // multiline
                // placeholder="Название"
            ></TextField>
        </ThemeProvider>
    )
}

export default App

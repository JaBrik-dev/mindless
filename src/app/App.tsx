import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import '@fontsource/nunito/700.css'

// import { Chip } from '@mui/material'
import CustomThemeProvider from './providers/CustomThemeProvider'
import { useState } from 'react'

import HomeIcon from '@mui/icons-material/Home'
import ChipComponent from '@shared/ui/chipComponent/ChipComponent'

function App() {
    const [isClicked, setIsClicked] = useState(false)

    const toggleChipClick = () => {
        setIsClicked((isClicked) => !isClicked)
    }

    return (
        <CustomThemeProvider>
            <ChipComponent
                label="some"
                icon={<HomeIcon />}
                isActive={isClicked}
                activeColor={'#da0f13'}
                onClick={toggleChipClick}
                onDelete={isClicked ? toggleChipClick : undefined}
            ></ChipComponent>
        </CustomThemeProvider>
    )
}

export default App

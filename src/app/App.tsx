import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import '@fontsource/nunito/700.css'

import GeneralProvider from './providers/GeneralProvider'
import HabitTrackerWidget from '@pages/generalPage/ui/habitTrackerWidget/HabitTrackerWidget'

function App() {
    return (
        <GeneralProvider>
            <HabitTrackerWidget habitId="1" />
        </GeneralProvider>
    )
}

export default App

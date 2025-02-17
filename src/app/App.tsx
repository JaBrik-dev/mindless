import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import '@fontsource/nunito/700.css'
import '@fontsource/nunito/500.css'

import GeneralProvider from './providers/GeneralProvider'
// import { EmotionContainerComponent } from '@features/emotionContainer/ui'
// import { PickersDay } from '@mui/x-date-pickers/PickersDay'
// import { DateCalendar, LocalizationProvider } from '@mui/x-date-pickers'
// import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
// import { ChipButtonComponent } from '@shared/ui'
// import CalendarComponent from '@features/calendar/ui/calendarComponent/CalendarComponent'
import { TaskComponent } from '@features/task/ui'

function App() {
    return (
        <GeneralProvider>
            <TaskComponent />
        </GeneralProvider>
    )
}

export default App

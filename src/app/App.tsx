import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import '@fontsource/nunito/700.css'
import '@fontsource/nunito/500.css'
import '@fontsource/nunito/600.css'

import GeneralProvider from './providers/GeneralProvider'
// import { EmotionContainerComponent } from '@features/emotionContainer/ui'
// import { PickersDay } from '@mui/x-date-pickers/PickersDay'
// import { DateCalendar, LocalizationProvider } from '@mui/x-date-pickers'
// import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
// import { TaskComponent } from '@widgets/task/ui'
// import { ITask } from '@entities/task/model'

// import Icon from '@assets/icons/category-icons/briefcase.svg?react'
// import { Box } from '@mui/material'

import EmotionsTracker from '@pages/emotions-tracker/ui/emotionsTracker/EmotionsTracker'
import { TaskCreate } from '@pages/task-create/ui'
import { CalendarComponent } from '@features/calendar/ui'
import { HabitCreate } from '@pages/habit-create/ui'
import GeneralPageComponent from '@pages/general/ui'
import { TasksPageComponent } from '@pages/tasks/ui'
import { EmotionsPageComponent } from '@pages/emotions/ui'
// import { TasksPageComponent } from '@pages/tasks/ui'
// import EmotionComponent from '@pages/emotions/ui/emotionComponent/EmotionComponent'
// import { Box } from '@mui/material'

// const task: ITask = {
//     id: '1',
//     date: new Date(),
//     title: 'Сдать проект',
//     subtitle: 'Написать реферат',
//     isFavorite: true,
//     category: {
//         id: '1',
//         name: 'work',
//         color: '#FF8696',
//         icon: <Icon />,
//     },
// }

function App() {
    return (
        <GeneralProvider>
            {/* <GeneralPageComponent /> */}
            <EmotionsPageComponent />
            {/* <TasksPageComponent /> */}
            {/* <CalendarComponent nobg withoutBtns /> */}
            {/* <MoodChooseScreen /> */}
            {/* <EmotionsChooseScreen /> */}
            {/* <SummaryScreen /> */}
            {/* <EmotionsTracker /> */}
            {/* <TaskCreate /> */}
            {/* <HabitCreate /> */}
        </GeneralProvider>
    )
}

export default App

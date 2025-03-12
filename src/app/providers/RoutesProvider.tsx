import { Route, BrowserRouter as Router, Routes } from 'react-router'

import { Container } from '@mui/material'

import { PrivateRoutes } from '@app/ui'

import { EmotionsTracker } from '@pages/emotions-tracker/ui'
import { EmotionsPageComponent } from '@pages/emotions/ui'
import { HabitCreate } from '@pages/habit-create/ui'
import { HomePageComponent } from '@pages/home/ui'
import { TaskCreate } from '@pages/task-create/ui'
import { TasksPageComponent } from '@pages/tasks/ui'

// interface IProps {
//     children: React.ReactNode
// }

function RoutesProvider(/* { children }: IProps */) {
    return (
        <Router>
            <Container>
                <Routes>
                    <Route element={<PrivateRoutes />}>
                        <Route path="home" element={<HomePageComponent />} />
                        <Route
                            path="emotions"
                            element={<EmotionsPageComponent />}
                        />
                        <Route path="tasks" element={<TasksPageComponent />} />
                        <Route path="task-create" element={<TaskCreate />} />
                        <Route path="habit-create" element={<HabitCreate />} />
                        <Route
                            path="emotions-tracker"
                            element={<EmotionsTracker />}
                        />
                    </Route>
                </Routes>
            </Container>
        </Router>
    )
}

export default RoutesProvider

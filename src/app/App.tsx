import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import '@fontsource/nunito/700.css'

import GeneralProvider from './providers/GeneralProvider'
import { EmotionContainerComponent } from '@features/emotionContainer/ui'

function App() {
    return (
        <GeneralProvider>
            <EmotionContainerComponent />
        </GeneralProvider>
    )
}

export default App

import CustomThemeProvider from './CustomThemeProvider'
import ReduxProvider from './ReduxProvider'
import LocaleProvider from './LocaleProvider'
import RoutesProvider from './RoutesProvider'
import AuthProvider from './AuthProvider'
import { WebAppProvider } from '@vkruglikov/react-telegram-web-app'

function GeneralProvider() {
    return (
        <CustomThemeProvider>
            <LocaleProvider>
                <AuthProvider>
                    <ReduxProvider>
                        <WebAppProvider>
                            <RoutesProvider />
                        </WebAppProvider>
                    </ReduxProvider>
                </AuthProvider>
            </LocaleProvider>
        </CustomThemeProvider>
    )
}

export default GeneralProvider

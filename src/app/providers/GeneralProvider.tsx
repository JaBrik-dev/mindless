import CustomThemeProvider from './CustomThemeProvider'
import ReduxProvider from './ReduxProvider'
import LocaleProvider from './LocaleProvider'
import RoutesProvider from './RoutesProvider'
import AuthProvider from './AuthProvider'
import { WebAppProvider } from '@vkruglikov/react-telegram-web-app'
import ToastProvider from './ToastProvider'
import DemoProvider from './DemoProvider'

function GeneralProvider() {
    return (
        <CustomThemeProvider>
            <LocaleProvider>
                <WebAppProvider>
                    <AuthProvider>
                        <ReduxProvider>
                            <ToastProvider>
                                <DemoProvider>
                                    <RoutesProvider />
                                </DemoProvider>
                            </ToastProvider>
                        </ReduxProvider>
                    </AuthProvider>
                </WebAppProvider>
            </LocaleProvider>
        </CustomThemeProvider>
    )
}

export default GeneralProvider

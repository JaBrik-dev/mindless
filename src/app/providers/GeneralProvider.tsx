import CustomThemeProvider from './CustomThemeProvider'
import ReduxProvider from './ReduxProvider'
import LocaleProvider from './LocaleProvider'
import RoutesProvider from './RoutesProvider'
import AuthProvider from './AuthProvider'

function GeneralProvider() {
    return (
        <CustomThemeProvider>
            <LocaleProvider>
                <AuthProvider>
                    <ReduxProvider>
                        <RoutesProvider />
                    </ReduxProvider>
                </AuthProvider>
            </LocaleProvider>
        </CustomThemeProvider>
    )
}

export default GeneralProvider

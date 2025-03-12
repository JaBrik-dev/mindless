import { getLocalStorageItem } from '@shared/lib/localStorage'

import { createContext, ReactNode, useMemo } from 'react'

interface IProps {
    children: ReactNode
}

interface IAuthContext {
    isAuth: boolean
}

const AuthContext = createContext<IAuthContext>({
    isAuth: false,
})

function AuthProvider({ children }: IProps) {
    const isAuth = useMemo(() => {
        const isAuth = getLocalStorageItem('isAuth')

        if (typeof isAuth === 'boolean') {
            return isAuth
        }

        return false
    }, [])

    console.log(isAuth)

    return (
        <AuthContext.Provider value={{ isAuth }}>
            {children}
        </AuthContext.Provider>
    )
}

export { AuthContext }
export default AuthProvider

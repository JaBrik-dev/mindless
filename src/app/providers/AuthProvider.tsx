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
        const isAuth = getLocalStorageItem('token')

        if (typeof isAuth === 'string') {
            return !!isAuth.length
        }

        return false
    }, [])

    return (
        <AuthContext.Provider value={{ isAuth }}>
            {children}
        </AuthContext.Provider>
    )
}

export { AuthContext }
export default AuthProvider

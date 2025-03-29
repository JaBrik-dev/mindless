import {
    createContext,
    Dispatch,
    ReactNode,
    SetStateAction,
    useState,
} from 'react'

interface IProps {
    children: ReactNode
}

interface IAuthContext {
    isAuth: boolean
    setAuth: Dispatch<SetStateAction<boolean>>
}

const AuthContext = createContext<IAuthContext>({
    isAuth: false,
    setAuth: () => {},
})

function AuthProvider({ children }: IProps) {
    const [isAuth, setIsAuth] = useState(false)

    return (
        <AuthContext.Provider value={{ isAuth, setAuth: setIsAuth }}>
            {children}
        </AuthContext.Provider>
    )
}

export { AuthContext }
export default AuthProvider

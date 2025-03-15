import { AuthContext } from '@app/providers/AuthProvider'
import { useContext } from 'react'
import { Outlet } from 'react-router'
import Auth from '../auth/Auth'

function PrivateRoutes() {
    const { isAuth } = useContext(AuthContext)

    return isAuth ? <Outlet /> : <Auth />
}

export default PrivateRoutes

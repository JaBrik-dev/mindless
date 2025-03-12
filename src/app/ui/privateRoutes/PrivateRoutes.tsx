import { AuthContext } from '@app/providers/AuthProvider'
import { useContext } from 'react'
import { Outlet } from 'react-router'

function PrivateRoutes() {
    const { isAuth } = useContext(AuthContext)

    return isAuth ? <Outlet /> : null
}

export default PrivateRoutes

import { AuthContext } from '@app/providers/AuthProvider'
import { useContext } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router'
import Auth from '../auth/Auth'
import { BackButton } from '@vkruglikov/react-telegram-web-app'

function PrivateRoutes() {
    const { isAuth } = useContext(AuthContext)

    const location = useLocation()
    const navigate = useNavigate()

    return isAuth ? (
        <>
            <Outlet />
            {location.pathname !== '/home' ? (
                <BackButton onClick={() => navigate(-1)} />
            ) : null}
        </>
    ) : (
        <Auth />
    )
}

export default PrivateRoutes

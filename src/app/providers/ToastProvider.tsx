import { ReactNode } from 'react'

import { ToastContainer } from 'react-toastify'

interface IProps {
    children: ReactNode
}

function ToastProvider({ children }: IProps) {
    return (
        <>
            {children}
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                // transition={Bounce}
            />
        </>
    )
}

export default ToastProvider

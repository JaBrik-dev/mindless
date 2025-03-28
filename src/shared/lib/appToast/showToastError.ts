import { toast } from 'react-toastify'

function showToastError(msg: string) {
    toast.error(msg)
}

export default showToastError

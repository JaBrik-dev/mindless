import { IResponseError } from '@shared/model'
import { showToastError } from '../appToast'

function errorHandler(error: IResponseError) {
    showToastError(error.message)
}

export default errorHandler

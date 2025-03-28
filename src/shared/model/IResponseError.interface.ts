import IErrors from './IErrors.interface'

interface IResponseError {
    status: 'error'
    message: string
    errors: IErrors
}

export default IResponseError

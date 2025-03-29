import IErrors from './IErrors.interface'

interface IResponseError {
    status: 'error'
    message: string
    errors: IErrors | null
}

export default IResponseError

interface IResponse<T> {
    status: string
    message: string
    data: T
}

export default IResponse

import { IResponseError } from '@shared/model'
import { AxiosError } from 'axios'
import { useCallback, useState } from 'react'

interface IErrors {
    [key: string]: string[] | null
}

function useErrors(): [(error: AxiosError<IResponseError>) => void, IErrors] {
    const [errors, setErrors] = useState<IErrors>({})

    const handleErrors = useCallback((error: AxiosError<IResponseError>) => {
        if (error.response && error.response.data.errors) {
            setErrors(error.response.data.errors)
        }
    }, [])

    return [handleErrors, errors]
}

export default useErrors

import { ReactNode } from 'react'

import 'dayjs/locale/ru'
import dayjs from 'dayjs'

interface IProps {
    children: ReactNode
}

dayjs.locale('ru')

function LocaleProvider({ children }: IProps) {
    return <>{children}</>
}

export default LocaleProvider

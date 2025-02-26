import { useEffect, useState } from 'react'

import { useMediaQuery } from '@mui/material'

import emotionSizes from '@pages/emotions/config/emotionSizes.config'

function useEmotionMinMaxSize() {
    const [size, setSize] = useState<{ min: number; max: number }>(
        emotionSizes.small
    )

    const isMiniMobile = useMediaQuery((theme) => theme.breakpoints.down(455))
    const isMediumMobile = useMediaQuery((theme) => theme.breakpoints.down(755))

    useEffect(() => {
        if (isMiniMobile) {
            setSize(emotionSizes.small)
            return
        }

        if (isMediumMobile) {
            setSize(emotionSizes.medium)
            return
        }

        setSize(emotionSizes.max)
    }, [isMediumMobile, isMiniMobile])

    return [size.min, size.max]
}

export default useEmotionMinMaxSize

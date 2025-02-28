import { useMemo } from 'react'

import screens from '@pages/emotions-tracker/config/screens.config'
import { useAppDispatch, useAppSelector } from '@shared/lib/appHooks'
import { getCurrScreenNum } from '@pages/emotions-tracker/model/selectors'
import { changeScreen } from '@pages/emotions-tracker/model/emotionTrackerSlice'

function useCurrScreen() {
    const currScreenNum = useAppSelector(getCurrScreenNum)
    const dispatch = useAppDispatch()

    const currScreen = useMemo(() => {
        if (!screens[currScreenNum])
            throw new Error('Unable to find emotions tracker screen.')

        return screens[currScreenNum]
    }, [currScreenNum])

    function nextScreen() {
        if (currScreenNum + 1 >= screens.length) return

        dispatch(changeScreen(currScreenNum + 1))
    }

    function prevScreen() {
        if (currScreenNum <= 0) return

        dispatch(changeScreen(currScreenNum - 1))
    }

    return {
        currScreen,
        nextScreen,
        prevScreen,
        currScreenNum,
    }
}

export default useCurrScreen

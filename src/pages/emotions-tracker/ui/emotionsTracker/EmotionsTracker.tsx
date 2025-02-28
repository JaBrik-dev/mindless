import useCurrScreen from '@pages/emotions-tracker/lib/tracker/useCurrScreen'

function EmotionsTracker() {
    const { currScreen } = useCurrScreen()

    return <>{currScreen}</>
}

export default EmotionsTracker

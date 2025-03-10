import { Button } from '@mui/material'
import useCurrScreen from '@pages/emotions-tracker/lib/tracker/useCurrScreen'

import { CreatePageLayout } from '@shared/ui'

function EmotionsTracker() {
    const { currScreen, currScreenNum, prevScreen } = useCurrScreen()

    return (
        <CreatePageLayout
            btns={[
                <Button
                    key={1}
                    sx={{
                        visibility: currScreenNum <= 0 ? 'hidden' : 'visible',
                        fontWeight: 700,
                        fontSize: '20px !important',
                    }}
                    onClick={prevScreen}
                    color="primary"
                    variant="text"
                >
                    Назад
                </Button>,
            ]}
        >
            {currScreen}
        </CreatePageLayout>
    )
}

export default EmotionsTracker

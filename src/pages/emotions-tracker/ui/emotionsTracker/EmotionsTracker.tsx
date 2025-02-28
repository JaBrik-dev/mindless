import { Box, Button, IconButton } from '@mui/material'
import useCurrScreen from '@pages/emotions-tracker/lib/tracker/useCurrScreen'

import CloseIcon from '@assets/icons/close-icon.svg?react'

function EmotionsTracker() {
    const { currScreen, currScreenNum, prevScreen } = useCurrScreen()

    return (
        <Box>
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}
            >
                <Button
                    sx={{
                        visibility: currScreenNum <= 0 ? 'hidden' : 'visible',
                        fontWeight: 700,
                        fontSize: '20px !important',
                    }}
                    onClick={prevScreen}
                    color="secondary"
                    variant="text"
                >
                    Назад
                </Button>
                <IconButton
                    LinkComponent={'a'}
                    href="/"
                    sx={{
                        fontSize: '32px',
                    }}
                    color="primary"
                >
                    <CloseIcon
                        style={{
                            borderRadius: '100%',
                            boxShadow: `0px 0px 4px -2px #000000`,
                        }}
                    />
                </IconButton>
            </Box>
            {currScreen}
        </Box>
    )
}

export default EmotionsTracker

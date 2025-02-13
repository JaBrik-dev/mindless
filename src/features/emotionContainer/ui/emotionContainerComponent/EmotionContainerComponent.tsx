import { Stack } from '@mui/material'
import { ContainerComponent } from '@shared/ui'

function EmotionContainerComponent() {
    return (
        <Stack sx={{ height: 132 }}>
            <ContainerComponent
                values={[
                    {
                        color: 'red',
                        value: 50,
                    },
                    {
                        color: 'blue',
                        value: 50,
                    },
                ]}
            />
        </Stack>
    )
}

export default EmotionContainerComponent

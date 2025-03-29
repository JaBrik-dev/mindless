import { EmotionContainerComponent } from '@features/emotionContainer/ui'
import { Box, Typography } from '@mui/material'
import { IEmotionListProps } from '@widgets/emotionsList/model'

function EmotionsListComponent({
    sx,
    emotions,
    itemHeight = '144px',
    emotionsGap = '10px',
    maxItemWidth = '44px',
    labelPlaceSide = 'down',
    itemFontWeight = 600,
    ...props
}: IEmotionListProps) {
    const items = emotions.map(({ label: label, colors, value, id }) => {
        return (
            <Box
                key={id}
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    flexDirection: 'column',
                    width: `calc(100%/${emotions.length} - ${emotionsGap})`,
                    maxWidth: maxItemWidth,
                    height: itemHeight,
                    transition: 'all 0.3s',
                }}
            >
                {labelPlaceSide === 'up' ? (
                    <Typography fontWeight={itemFontWeight} mb="12px">
                        {label}
                    </Typography>
                ) : null}
                <EmotionContainerComponent
                    width={'100%'}
                    height={'100%'}
                    value={value}
                    colors={colors}
                />
                {labelPlaceSide === 'down' ? (
                    <Typography fontWeight={itemFontWeight}>{label}</Typography>
                ) : null}
            </Box>
        )
    })

    return (
        <Box
            {...props}
            sx={{
                ...sx,
                display: 'flex',
                alignItems: 'center',
                gap: `${emotionsGap}`,
                justifyContent: 'center',
                width: '100%',
                flexWrap: 'wrap',
            }}
        >
            {items}
        </Box>
    )
}

export default EmotionsListComponent

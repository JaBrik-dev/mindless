function getGradientFromColors(colors: string[]) {
    if (colors.length > 1) {
        const gradientColors = colors.reduce((prevColor, currColor, index) => {
            const comma = index < colors.length - 1 ? ',' : ''

            return `${prevColor} ${currColor} ${
                (index / (colors.length - 1)) * 100
            }%${comma}`
        }, '')

        return gradientColors.trim()
    }

    return colors[0] ?? ''
}

export default getGradientFromColors

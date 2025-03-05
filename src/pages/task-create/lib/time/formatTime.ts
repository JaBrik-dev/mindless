/**
 * Formats and validates time input
 * @param value Input time string
 * @returns Formatted time string (HH:MM format)
 */
export function formatTime(value: string): string {
    // Handle empty input
    if (!value.trim()) return ''

    // If the input already contains a colon, parse it directly
    if (value.includes(':')) {
        const [hoursStr, minutesStr] = value.split(':')

        // Parse hours and minutes, defaulting to 0 if invalid
        let hours = parseInt(hoursStr, 10) || 0
        let minutes = parseInt(minutesStr, 10) || 0

        // Validate and correct hours (0-23)
        if (hours > 23) hours = 23

        // Validate and correct minutes (0-59)
        if (minutes > 59) minutes = 59

        // Format with leading zeros
        const formattedHours = hours.toString().padStart(2, '0')
        const formattedMinutes = minutes.toString().padStart(2, '0')

        return `${formattedHours}:${formattedMinutes}`
    }

    // No colon found, treat as digits only
    const digits = value.replace(/\D/g, '')

    if (!digits) return ''

    // Get hours and minutes
    let hours = parseInt(digits.substring(0, 2) || '0', 10)
    let minutes = parseInt(digits.substring(2, 4) || '0', 10)

    // Validate and correct hours (0-23)
    if (hours > 23) hours = 23

    // Validate and correct minutes (0-59)
    if (minutes > 59) minutes = 59

    // Format hours and minutes with leading zeros
    const formattedHours = hours.toString().padStart(2, '0')
    const formattedMinutes = minutes.toString().padStart(2, '0')

    // Return formatted time
    return `${formattedHours}:${formattedMinutes}`
}

export default formatTime

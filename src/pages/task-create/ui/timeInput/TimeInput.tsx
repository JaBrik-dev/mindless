import { SxProps, Theme } from '@mui/material'
import { MiniRoundedInput } from '@shared/ui'
import formatTime from '@pages/task-create/lib/time/formatTime'
import {
    ChangeEvent,
    FocusEvent,
    KeyboardEvent,
    useCallback,
    useState,
} from 'react'

interface TimeInputProps {
    initialTime?: string
    onChange?: (time: string) => void
    sx?: SxProps<Theme>
}

function TimeInput({ initialTime = '', onChange, sx }: TimeInputProps) {
    // const [timeValue, setTimeValue] = useState(initialTime)
    const [inputValue, setInputValue] = useState(initialTime)

    // Handle input change without formatting
    const handleInputChange = useCallback(
        (e: ChangeEvent<HTMLInputElement>) => {
            // Only allow digits and colons
            const sanitizedValue = e.target.value.replace(/[^\d:]/g, '')

            // Auto-insert colon after 2 digits if user hasn't added one
            if (
                sanitizedValue.length === 2 &&
                !sanitizedValue.includes(':') &&
                e.target.value.length > inputValue.length
            ) {
                setInputValue(`${sanitizedValue}:`)
            } else {
                setInputValue(sanitizedValue)
            }
        },
        [inputValue]
    )

    // Format time and update state on blur
    const handleBlur = useCallback(
        (e: FocusEvent<HTMLInputElement>) => {
            const rawValue = e.target.value
            const formattedTime = formatTime(rawValue)

            // Update both input and time values
            setInputValue(formattedTime)

            // Call onChange callback if provided
            if (onChange) {
                onChange(formattedTime)
            }
        },
        [onChange]
    )

    // Handle Enter key to trigger blur and format time
    const handleKeyDown = useCallback((e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.currentTarget.blur()
        }
    }, [])

    return (
        <MiniRoundedInput
            value={inputValue}
            onChange={handleInputChange}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            placeholder="14:00"
            sx={{
                width: '98px',
                ...sx,
            }}
        />
    )
}

export default TimeInput

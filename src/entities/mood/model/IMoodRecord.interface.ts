import IMood from './IMood.interface'

interface IMoodRecord {
    id: string
    moodId: IMood['id']
    date: string  // ISO date string
}

export default IMoodRecord
import IMood from './IMood.interface'

interface IMoodTrack extends Omit<IMood, 'icon'> {
    percents: number
}

export default IMoodTrack

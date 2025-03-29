import Cookies from 'js-cookie'

function getCookiesItem(key: string): string | null {
    const item = Cookies.get(key)

    if (item) {
        return item
    }

    return null
}

export default getCookiesItem

import Cookies from 'js-cookie'

function setCookiesItem(key: string, value: string) {
    return Cookies.set(key, value)
}

export default setCookiesItem

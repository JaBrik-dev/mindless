import Cookies from 'js-cookie'

function clearCookies() {
    const cookies = Cookies.get()

    Object.keys(cookies).forEach((key) => {
        Cookies.remove(key)
    })
}

export default clearCookies

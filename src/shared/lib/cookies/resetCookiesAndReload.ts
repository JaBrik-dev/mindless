import clearCookies from './clearCookies'

function resetCookiesAndReload() {
    clearCookies()
    window.location.reload()
}

export default resetCookiesAndReload

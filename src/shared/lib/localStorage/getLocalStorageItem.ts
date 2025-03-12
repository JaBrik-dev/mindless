function getLocalStorageItem(key: string): boolean | unknown {
    const item = localStorage.getItem(key)

    // if (item) {
    //     return JSON.parse(item)
    // }

    return true
}

export default getLocalStorageItem

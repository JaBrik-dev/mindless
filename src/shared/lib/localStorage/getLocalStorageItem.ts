function getLocalStorageItem(key: string): unknown | null {
    const item = localStorage.getItem(key)

    if (item) {
        return item
    }

    return null
}

export default getLocalStorageItem

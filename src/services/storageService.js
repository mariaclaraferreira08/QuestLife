const storageService = {
    save(key, data) {
        localStorage.setItem(key, JSON.stringify(data))
    },

    get(key) {
        const data = localStorage.getItem(key)

        if (!data) {
            return null
        }

        try {
            return JSON.parse(data)
        } catch {
            return null
        }
    },

    remove(key) {
        localStorage.removeItem(key)
    }
}

export default storageService

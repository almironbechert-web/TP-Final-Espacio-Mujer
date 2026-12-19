import { useState } from "react"
import { AuthContext } from "./AuthContext"

const STORAGE_KEY = "espacio-mujer-admin"

const readSession = () => {
    try {
        return localStorage.getItem(STORAGE_KEY) === "1" ? { role: "admin" } : null
    } catch {
        return null
    }
}

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(readSession)

    const login = (username, password) => {
        const isValid =
            username === import.meta.env.VITE_ADMIN_USER &&
            password === import.meta.env.VITE_ADMIN_PASSWORD

        if (isValid) {
            setUser({ role: "admin" })
            try {
                localStorage.setItem(STORAGE_KEY, "1")
            } catch {
                // Storage may be unavailable; the session lasts until reload
            }
        }
        return isValid
    }

    const logout = () => {
        setUser(null)
        try {
            localStorage.removeItem(STORAGE_KEY)
        } catch {
            // Nothing to clean
        }
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export { AuthProvider }
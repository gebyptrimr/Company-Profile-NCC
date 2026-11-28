import { useState, useEffect } from 'react'

export function useAuth() {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('ncc_admin_user')
        return saved ? JSON.parse(saved) : null
    })
    const [token, setToken] = useState(() => localStorage.getItem('ncc_admin_token'))

    function login(userData, tokenValue) {
        localStorage.setItem('ncc_admin_user', JSON.stringify(userData))
        localStorage.setItem('ncc_admin_token', tokenValue)
        setUser(userData)
        setToken(tokenValue)
    }

    function logout() {
        localStorage.removeItem('ncc_admin_user')
        localStorage.removeItem('ncc_admin_token')
        setUser(null)
        setToken(null)
    }

    return { user, token, login, logout, isLoggedIn: !!token }
}
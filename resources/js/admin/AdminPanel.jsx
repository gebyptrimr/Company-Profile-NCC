import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from './useAuth'
import AdminLogin from './AdminLogin'
import AdminLayout from './AdminLayout'
import AdminDashboard from './AdminDashboard'
import AdminBerita from './AdminBerita'
import AdminGaleri from './AdminGaleri'
import AdminKontak from './AdminKontak'
import { api } from './api'

export default function AdminPanel() {
    const { user, isLoggedIn, login, logout } = useAuth()
    const [page, setPage] = useState('dashboard')
    const [unread, setUnread] = useState(0)

    async function handleLogout() {
        try { await api.logout() } catch {}
        logout()
    }

    if (!isLoggedIn) {
        return <AdminLogin onLogin={login} />
    }

    function renderPage() {
        switch (page) {
            case 'dashboard': return <AdminDashboard onNavigate={setPage} />
            case 'berita': return <AdminBerita />
            case 'berita-baru': return <AdminBerita initialView="form" />
            case 'galeri': return <AdminGaleri />
            case 'kontak': return <AdminKontak />
            default: return <AdminDashboard onNavigate={setPage} />
        }
    }

    return (
        <AdminLayout
            user={user}
            onLogout={handleLogout}
            activePage={page}
            onNavigate={setPage}
            unreadKontak={unread}
        >
            <motion.div
                key={page}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
            >
                {renderPage()}
            </motion.div>
        </AdminLayout>
    )
}
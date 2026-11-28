
import { useState } from 'react'
import { motion } from 'framer-motion'

const NAV = [
    { id: 'dashboard', label: 'Dashboard', icon: '▦' },
    { id: 'berita', label: 'Berita & Publikasi', icon: '◈' },
    { id: 'galeri', label: 'Galeri', icon: '◫' },
]

export default function AdminLayout({ user, onLogout, activePage, onNavigate, children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false)

    return (
        <div className="adm-shell">

            {/* SIDEBAR DESKTOP */}
            <aside className="adm-sidebar">
                <div className="adm-sidebar__brand">
                    <div className="adm-sidebar__logo">N</div>
                    <div>
                        <span className="adm-sidebar__brand-name">NUSA CHARTA</span>
                        <span className="adm-sidebar__brand-sub">Admin Panel</span>
                    </div>
                </div>

                <nav className="adm-sidebar__nav">
                    {NAV.map(item => (
                        <button
                            key={item.id}
                            onClick={() => onNavigate(item.id)}
                            className={`adm-nav-btn${activePage === item.id ? ' adm-nav-btn--active' : ''}`}
                        >
                            <span className="adm-nav-btn__icon">{item.icon}</span>
                            <span className="adm-nav-btn__label">{item.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="adm-sidebar__footer">
                    <div className="adm-sidebar__user">
                        <span className="adm-sidebar__user-name">{user?.name}</span>
                        <span className="adm-sidebar__user-email">{user?.email}</span>
                    </div>
                    <button onClick={onLogout} className="adm-logout-btn">
                        ↩ Keluar
                    </button>
                </div>
            </aside>

            {/* MOBILE HEADER */}
            <div className="adm-mobile-header">
                <div className="adm-mobile-header__brand">
                    <div className="adm-sidebar__logo adm-sidebar__logo--sm">N</div>
                    <span className="adm-mobile-header__label">ADMIN</span>
                </div>
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="adm-burger"
                    aria-label="Toggle menu"
                >
                    <span className={`adm-burger__line${sidebarOpen ? ' adm-burger__line--top-open' : ''}`} />
                    <span className={`adm-burger__line${sidebarOpen ? ' adm-burger__line--mid-open' : ''}`} />
                    <span className={`adm-burger__line${sidebarOpen ? ' adm-burger__line--bot-open' : ''}`} />
                </button>
            </div>

            {/* MOBILE DRAWER */}
            {sidebarOpen && (
                <motion.div
                    initial={{ x: -280 }}
                    animate={{ x: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="adm-mobile-drawer"
                >
                    <div className="adm-mobile-drawer__user">
                        <span className="adm-sidebar__user-name">{user?.name}</span>
                        <span className="adm-sidebar__user-email">{user?.email}</span>
                    </div>

                    <nav className="adm-mobile-drawer__nav">
                        {NAV.map(item => (
                            <button
                                key={item.id}
                                onClick={() => {
                                    onNavigate(item.id)
                                    setSidebarOpen(false)
                                }}
                                className={`adm-nav-btn${activePage === item.id ? ' adm-nav-btn--active' : ''}`}
                            >
                                <span className="adm-nav-btn__icon">{item.icon}</span>
                                <span className="adm-nav-btn__label">{item.label}</span>
                            </button>
                        ))}

                        <button
                            onClick={onLogout}
                            className="adm-logout-btn"
                            style={{ marginTop: 16 }}
                        >
                            ↩ Keluar
                        </button>
                    </nav>
                </motion.div>
            )}

            {/* KONTEN */}
            <main className="adm-main">
                {children}
            </main>
        </div>
    )
}

import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const MENU = [
    { label: 'Tentang', href: '/tentang-kami' },
    { label: 'Organisasi', href: '/organisasi' },
    { label: 'Program', href: '/program' },
    { label: 'Publikasi', href: '/publikasi' },
    { label: 'Galeri', href: '/galeri' },
]

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)
    const location = useLocation()

    return (
        <motion.header
            className="ncc-navbar"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
            <div className="ncc-navbar__inner">
                <Link to="/" className="ncc-navbar__logo">
                    <img
                        src="/image/logo-horizontal.png"
                        alt="Nusa Charta Center"
                    />
                </Link>

                <nav className="ncc-navbar__nav" aria-label="Navigasi utama">
                    {MENU.map(item => (
                        <Link
                            key={item.label}
                            to={item.href}
                            className={`ncc-navbar__link${location.pathname === item.href ? ' ncc-navbar__link--active' : ''}`}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <Link
                    to="/kontak"
                    className="ncc-navbar__cta"
                >
                    Hubungi Kami
                </Link>

                <button
                    className="ncc-navbar__burger"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
                    aria-expanded={menuOpen}
                >
                    <span className={`ncc-navbar__burger-line${menuOpen ? ' ncc-navbar__burger-line--top-open' : ''}`} />
                    <span className={`ncc-navbar__burger-line${menuOpen ? ' ncc-navbar__burger-line--mid-open' : ''}`} />
                    <span className={`ncc-navbar__burger-line${menuOpen ? ' ncc-navbar__burger-line--bot-open' : ''}`} />
                </button>
            </div>

            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        className="ncc-navbar__mobile"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                    >
                        {MENU.map(item => (
                            <Link
                                key={item.label}
                                to={item.href}
                                onClick={() => setMenuOpen(false)}
                                className="ncc-navbar__mobile-link"
                            >
                                {item.label}
                            </Link>
                        ))}
                        <Link
                            to="/kontak"
                            onClick={() => setMenuOpen(false)}
                            className="ncc-navbar__mobile-cta"
                        >
                            Hubungi Kami
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    )
}
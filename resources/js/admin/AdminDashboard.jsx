import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { api } from './api'

function StatCard({ label, value, sub, delay = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
            className="adm-stat-card"
        >
            <span className="adm-stat-card__label">{label}</span>
            <span className="adm-stat-card__value">{value}</span>
            {sub && <span className="adm-stat-card__sub">{sub}</span>}
        </motion.div>
    )
}

export default function AdminDashboard({ onNavigate }) {
    const [stats, setStats] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        api.stats()
            .then(r => r.json())
            .then(setStats)
            .finally(() => setLoading(false))
    }, [])

    return (
        <div className="adm-page">
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="adm-page-header"
            >
                <div>
                    <p className="adm-eyebrow">Dashboard</p>
                    <h1 className="adm-page-title">Selamat datang.</h1>
                    <p className="adm-page-desc">Kelola konten Nusa Charta Center dari sini.</p>
                </div>
            </motion.div>

            {loading ? (
                <div className="adm-state">
                    <div className="adm-spinner" />
                    Memuat statistik...
                </div>
            ) : stats && (
                <div className="adm-stat-grid">
                    <StatCard label="Total Berita"    value={stats.berita.total}     delay={0} />
                    <StatCard label="Dipublikasikan"  value={stats.berita.published} sub="artikel aktif"      delay={0.1} />
                    <StatCard label="Draft"           value={stats.berita.draft}     sub="belum publish"      delay={0.2} />
                    <StatCard label="Pesan Masuk"     value={stats.kontak.total}
                        sub={stats.kontak.unread > 0 ? `${stats.kontak.unread} belum dibaca` : 'semua sudah dibaca'}
                        delay={0.3} />
                </div>
            )}

            <div className="adm-quick-grid">
                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    onClick={() => onNavigate('berita-baru')}
                    className="adm-quick-card"
                >
                    <div>
                        <p className="adm-eyebrow" style={{ marginBottom: 0 }}>Tambah Baru</p>
                        <h3 className="adm-quick-card__title">Tulis artikel baru</h3>
                        <p className="adm-quick-card__desc">Buat berita atau publikasi baru untuk website.</p>
                    </div>
                    <span className="adm-quick-card__arrow">↗</span>
                </motion.button>

                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    onClick={() => onNavigate('kontak')}
                    className="adm-quick-card"
                >
                    <div>
                        <p className="adm-eyebrow" style={{ marginBottom: 0 }}>Pesan Masuk</p>
                        <h3 className="adm-quick-card__title">Lihat pesan</h3>
                        <p className="adm-quick-card__desc">
                            {stats?.kontak.unread > 0
                                ? `Ada ${stats.kontak.unread} pesan yang belum dibaca.`
                                : 'Semua pesan sudah dibaca.'}
                        </p>
                    </div>
                    <span className="adm-quick-card__arrow">↗</span>
                </motion.button>
            </div>
        </div>
    )
}   
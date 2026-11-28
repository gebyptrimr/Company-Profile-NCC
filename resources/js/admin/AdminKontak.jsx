import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { api } from './api'

export default function AdminKontak() {
    const [items, setItems]     = useState([])
    const [loading, setLoading] = useState(true)
    const [selected, setSelected] = useState(null)

    useEffect(() => { fetchList() }, [])

    async function fetchList() {
        setLoading(true)
        const res  = await api.kontak.list()
        const data = await res.json()
        setItems(data.data ?? [])
        setLoading(false)
    }

    async function handleRead(id) {
        await api.kontak.markRead(id)
        setItems(prev => prev.map(i => i.id === id ? { ...i, is_read: true } : i))
        if (selected?.id === id) setSelected(prev => ({ ...prev, is_read: true }))
    }

    return (
        <div className="adm-page">
            <div className="adm-page-header">
                <div>
                    <p className="adm-eyebrow">Kotak Masuk</p>
                    <h1 className="adm-page-title">Pesan Masuk</h1>
                </div>
            </div>

            {loading ? (
                <div className="adm-state">
                    <div className="adm-spinner" />
                    Memuat pesan...
                </div>
            ) : items.length === 0 ? (
                <div className="adm-state adm-state--center">
                    <p className="adm-empty__text">Belum ada pesan masuk.</p>
                </div>
            ) : (
                <div className="adm-kontak-grid">
                    <div className="adm-kontak-list">
                        {items.map(item => (
                            <button
                                key={item.id}
                                onClick={() => { setSelected(item); if (!item.is_read) handleRead(item.id) }}
                                className={`adm-kontak-item${selected?.id === item.id ? ' adm-kontak-item--active' : ''}`}
                            >
                                <div className="adm-kontak-item__row">
                                    <div className="adm-kontak-item__left">
                                        <div className="adm-kontak-item__name-row">
                                            {!item.is_read && <span className="adm-unread-dot" />}
                                            <span className={`adm-kontak-item__name${item.is_read ? ' adm-kontak-item__name--read' : ''}`}>
                                                {item.nama}
                                            </span>
                                        </div>
                                        <p className="adm-kontak-item__subject">
                                            {item.subjek || 'Tanpa subjek'}
                                        </p>
                                    </div>
                                    <span className="adm-kontak-item__date">
                                        {new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                                    </span>
                                </div>
                            </button>
                        ))}
                    </div>

                    {selected ? (
                        <motion.div
                            key={selected.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            className="adm-kontak-detail"
                        >
                            <div className="adm-kontak-detail__header">
                                <p className="adm-kontak-detail__subject">
                                    {selected.subjek || 'Tanpa subjek'}
                                </p>
                                <h2 className="adm-kontak-detail__name">{selected.nama}</h2>
                                <p className="adm-kontak-detail__email">{selected.email}</p>
                                <p className="adm-kontak-detail__date">
                                    {new Date(selected.created_at).toLocaleDateString('id-ID', {
                                        day: 'numeric', month: 'long', year: 'numeric',
                                        hour: '2-digit', minute: '2-digit',
                                    })}
                                </p>
                            </div>
                            <p className="adm-kontak-detail__body">{selected.pesan}</p>
                            <div className="adm-kontak-detail__footer">
                                <a
                                    href={`mailto:${selected.email}`}
                                    className="adm-btn adm-btn--primary"
                                >
                                    Balas via Email
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path d="M3 13L13 3M13 3H5M13 3V11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </a>
                            </div>
                        </motion.div>
                    ) : (
                        <div className="adm-kontak-empty">
                            <p>Pilih pesan untuk melihat isinya.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}
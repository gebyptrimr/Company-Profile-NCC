import { useState } from 'react'
import { motion } from 'framer-motion'
import { api } from './api'

export default function AdminLogin({ onLogin }) {
    const [form, setForm] = useState({ email: '', password: '' })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    async function handleSubmit(e) {
        e.preventDefault()
        setLoading(true)
        setError('')
        try {
            const res = await api.login(form)
            const data = await res.json()
            if (!res.ok) {
                setError(data.message || 'Login gagal.')
                return
            }
            onLogin(data.user, data.token)
        } catch {
            setError('Terjadi kesalahan. Coba lagi.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="adm-login">
            <div className="adm-login__bg">
                <div className="adm-login__glow-a" />
                <div className="adm-login__glow-b" />
                <div className="adm-login__glow-c" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="adm-login__card"
            >
                <div className="adm-login__header">
                    <div className="adm-login__icon">N</div>
                    <h1 className="adm-login__title">Admin Panel</h1>
                    <p className="adm-login__sub">Nusa Charta Center</p>
                </div>

                <form onSubmit={handleSubmit} className="adm-login__form">
                    <div className="adm-field">
                        <label>Email</label>
                        <input
                            type="email"
                            value={form.email}
                            onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                            required
                            placeholder="admin@nusacharta.com"
                        />
                    </div>
                    <div className="adm-field">
                        <label>Password</label>
                        <input
                            type="password"
                            value={form.password}
                            onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                            required
                            placeholder="••••••••"
                        />
                    </div>

                    {error && <p className="adm-login__error">{error}</p>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="adm-login__submit"
                    >
                        {loading ? 'Masuk...' : 'Masuk ke Panel'}
                        {!loading && (
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                <path d="M3 15L15 3M15 3H6M15 3V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        )}
                    </button>
                </form>

                <p className="adm-login__footer">
                    Akses terbatas untuk administrator Nusa Charta Center
                </p>
            </motion.div>
        </main>
    )
}
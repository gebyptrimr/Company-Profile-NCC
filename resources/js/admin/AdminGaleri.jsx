import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { api } from './api'

const KATEGORI = ['kegiatan', 'seminar', 'pelatihan', 'lainnya']

function GaleriForm({ initial, onSave, onCancel }) {
    const [form, setForm] = useState({
        judul:     initial?.judul     || '',
        kategori:  initial?.kategori  || 'kegiatan',
        deskripsi: initial?.deskripsi || '',
    })
    const [fotos, setFotos]               = useState([])
    const [previews, setPreviews]         = useState([])
    const [existingFotos, setExistingFotos] = useState(initial?.fotos || [])
    const [loading, setLoading]           = useState(false)
    const [error, setError]               = useState('')

    function handleFotos(e) {
        const files = Array.from(e.target.files)
        setFotos(files)
        setPreviews(files.map(f => URL.createObjectURL(f)))
    }

    async function handleHapusFotoExisting(fotoId) {
        await api.galeri.deleteFoto(fotoId)
        setExistingFotos(prev => prev.filter(f => f.id !== fotoId))
    }

    async function handleSubmit(e) {
        e.preventDefault()
        if (!initial && fotos.length === 0) {
            setError('Minimal satu foto wajib diupload.')
            return
        }
        setLoading(true)
        setError('')
        const formData = new FormData()
        formData.append('judul', form.judul)
        formData.append('kategori', form.kategori)
        formData.append('deskripsi', form.deskripsi)
        fotos.forEach(f => formData.append('fotos[]', f))
        if (initial) formData.append('_method', 'PUT')
        try {
            const res  = initial
                ? await api.galeri.update(initial.id, formData)
                : await api.galeri.create(formData)
            const data = await res.json()
            if (!res.ok) { setError(data.message || 'Gagal menyimpan.'); return }
            onSave(data.data)
        } catch {
            setError('Terjadi kesalahan.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="adm-form">
            <div className="adm-form-grid adm-form-grid--2">
                <div className="adm-field adm-form-grid__full">
                    <label>Judul Kegiatan</label>
                    <input
                        value={form.judul}
                        onChange={e => setForm(p => ({ ...p, judul: e.target.value }))}
                        required
                        placeholder="Nama kegiatan..."
                    />
                </div>

                <div className="adm-field">
                    <label>Kategori</label>
                    <select
                        value={form.kategori}
                        onChange={e => setForm(p => ({ ...p, kategori: e.target.value }))}
                    >
                        {KATEGORI.map(k => (
                            <option key={k} value={k}>{k.charAt(0).toUpperCase() + k.slice(1)}</option>
                        ))}
                    </select>
                </div>

                <div className="adm-field">
                    <label>Upload Foto {initial ? '(tambah foto baru)' : '(bisa pilih banyak sekaligus)'}</label>
                    <input type="file" accept="image/*" multiple onChange={handleFotos} />
                    {fotos.length > 0 && (
                        <span className="adm-field__hint">{fotos.length} foto dipilih</span>
                    )}
                </div>

                {previews.length > 0 && (
                    <div className="adm-form-grid__full">
                        <div className="adm-field">
                            <label>Preview Foto Baru</label>
                        </div>
                        <div className="adm-preview-grid">
                            {previews.map((src, i) => (
                                <div key={i} className="adm-preview-item">
                                    <img src={src} alt="" />
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {existingFotos.length > 0 && (
                    <div className="adm-form-grid__full">
                        <div className="adm-field">
                            <label>Foto Tersimpan ({existingFotos.length} foto)</label>
                        </div>
                        <div className="adm-preview-grid">
                            {existingFotos.map(foto => (
                                <div key={foto.id} className="adm-preview-item">
                                    <img src={`/storage/${foto.foto}`} alt="" />
                                    <button
                                        type="button"
                                        onClick={() => handleHapusFotoExisting(foto.id)}
                                        className="adm-preview-item__delete"
                                    >
                                        Hapus
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="adm-field adm-form-grid__full">
                    <label>Deskripsi</label>
                    <textarea
                        rows={3}
                        value={form.deskripsi}
                        onChange={e => setForm(p => ({ ...p, deskripsi: e.target.value }))}
                        placeholder="Deskripsi singkat kegiatan..."
                    />
                </div>
            </div>

            {error && <p className="adm-form-error">{error}</p>}

            <div className="adm-form-actions">
                <button type="submit" disabled={loading} className="adm-btn adm-btn--primary">
                    {loading ? 'Menyimpan...' : initial ? 'Simpan Perubahan' : 'Buat Kegiatan'}
                </button>
                <button type="button" onClick={onCancel} className="adm-btn adm-btn--outline">
                    Batal
                </button>
            </div>
        </form>
    )
}

export default function AdminGaleri() {
    const [view, setView]         = useState('list')
    const [items, setItems]       = useState([])
    const [loading, setLoading]   = useState(true)
    const [selected, setSelected] = useState(null)
    const [deleteId, setDeleteId] = useState(null)
    const [page, setPage]         = useState(1)
    const [lastPage, setLastPage] = useState(1)

    useEffect(() => { if (view === 'list') fetchList(1) }, [view])

    async function fetchList(p) {
        setLoading(true)
        const res  = await api.galeri.list(`?page=${p}`)
        const data = await res.json()
        setItems(data.data ?? [])
        setLastPage(data.last_page ?? 1)
        setPage(p)
        setLoading(false)
    }

    async function handleDelete(id) {
        await api.galeri.delete(id)
        setDeleteId(null)
        fetchList(page)
    }

    if (view === 'form') {
        return (
            <div className="adm-page">
                <div className="adm-page-header adm-page-header--simple">
                    <button onClick={() => { setView('list'); setSelected(null) }} className="adm-back">
                        ← Kembali
                    </button>
                    <div className="adm-divider-line" />
                </div>
                <p className="adm-eyebrow">{selected ? 'Edit Kegiatan' : 'Kegiatan Baru'}</p>
                <h1 className="adm-page-title" style={{ marginBottom: 32 }}>
                    {selected ? selected.judul : 'Tambah kegiatan baru.'}
                </h1>
                <GaleriForm
                    initial={selected}
                    onSave={() => { setView('list'); setSelected(null) }}
                    onCancel={() => { setView('list'); setSelected(null) }}
                />
            </div>
        )
    }

    return (
        <div className="adm-page">
            <div className="adm-page-header">
                <div>
                    <p className="adm-eyebrow">Kelola Galeri</p>
                    <h1 className="adm-page-title">Galeri Kegiatan</h1>
                </div>
                <button
                    onClick={() => { setSelected(null); setView('form') }}
                    className="adm-btn adm-btn--primary"
                >
                    + Kegiatan Baru
                </button>
            </div>

            {loading ? (
                <div className="adm-state">
                    <div className="adm-spinner" /> Memuat...
                </div>
            ) : items.length === 0 ? (
                <div className="adm-state adm-state--center">
                    <p className="adm-empty__text">Belum ada kegiatan.</p>
                    <button onClick={() => setView('form')} className="adm-btn adm-btn--outline adm-btn--sm">
                        Tambah kegiatan pertama ↗
                    </button>
                </div>
            ) : (
                <div className="adm-galeri-grid">
                    {items.map(item => {
                        const fotos   = item.fotos || []
                        const tampil  = fotos.slice(0, 3)
                        const sisanya = fotos.length - 3

                        return (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ ease: [0.22, 1, 0.36, 1] }}
                                className="adm-galeri-card"
                            >
                                <div className="adm-galeri-card__photos">
                                    {tampil.length === 0 ? (
                                        <div className="adm-galeri-card__empty">Belum ada foto</div>
                                    ) : tampil.map((foto, i) => (
                                        <div key={foto.id} className="adm-galeri-card__photo">
                                            <img src={`/storage/${foto.foto}`} alt="" />
                                            {i === 2 && sisanya > 0 && (
                                                <div className="adm-galeri-card__more">+{sisanya}</div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                                <div className="adm-galeri-card__body">
                                    <p className="adm-galeri-card__cat">{item.kategori}</p>
                                    <h3 className="adm-galeri-card__title">{item.judul}</h3>
                                    <p className="adm-galeri-card__count">{fotos.length} foto</p>
                                    <div className="adm-galeri-card__actions">
                                        <button
                                            onClick={() => { setSelected(item); setView('form') }}
                                            className="adm-btn adm-btn--outline adm-btn--sm"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => setDeleteId(item.id)}
                                            className="adm-btn adm-btn--danger-outline adm-btn--sm"
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            )}

            {page < lastPage && (
                <div className="adm-load-more">
                    <button onClick={() => fetchList(page + 1)} className="adm-load-btn">
                        Muat lebih banyak ↓
                    </button>
                </div>
            )}

            {deleteId && (
                <div className="adm-modal-backdrop">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="adm-modal"
                    >
                        <h3 className="adm-modal__title">Hapus kegiatan ini?</h3>
                        <p className="adm-modal__desc">Semua foto dalam kegiatan ini akan ikut terhapus permanen.</p>
                        <div className="adm-modal__actions">
                            <button onClick={() => handleDelete(deleteId)} className="adm-btn adm-btn--danger">
                                Ya, Hapus
                            </button>
                            <button onClick={() => setDeleteId(null)} className="adm-btn adm-btn--outline">
                                Batal
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    )
}
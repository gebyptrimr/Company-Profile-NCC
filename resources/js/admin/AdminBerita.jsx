import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { api } from './api'

function Editor({ value, onChange }) {
    const editor = useEditor({
        extensions: [StarterKit],
        content: value,
        onUpdate: ({ editor }) => onChange(editor.getHTML()),
    })

    const TOOLS = [
        { label: 'B',      action: () => editor?.chain().focus().toggleBold().run(),                  active: editor?.isActive('bold') },
        { label: 'I',      action: () => editor?.chain().focus().toggleItalic().run(),                active: editor?.isActive('italic') },
        { label: 'H2',     action: () => editor?.chain().focus().toggleHeading({ level: 2 }).run(),   active: editor?.isActive('heading', { level: 2 }) },
        { label: 'H3',     action: () => editor?.chain().focus().toggleHeading({ level: 3 }).run(),   active: editor?.isActive('heading', { level: 3 }) },
        { label: '• List', action: () => editor?.chain().focus().toggleBulletList().run(),            active: editor?.isActive('bulletList') },
        { label: '1. List',action: () => editor?.chain().focus().toggleOrderedList().run(),           active: editor?.isActive('orderedList') },
        { label: '"',      action: () => editor?.chain().focus().toggleBlockquote().run(),            active: editor?.isActive('blockquote') },
    ]

    return (
        <div className="adm-editor">
            <div className="adm-editor__toolbar">
                {TOOLS.map(btn => (
                    <button
                        key={btn.label}
                        type="button"
                        onClick={btn.action}
                        className={`adm-editor__tool-btn${btn.active ? ' adm-editor__tool-btn--active' : ''}`}
                    >
                        {btn.label}
                    </button>
                ))}
            </div>
            <EditorContent
                editor={editor}
                className="adm-editor__content article-content"
            />
        </div>
    )
}

function BeritaForm({ initial, onSave, onCancel }) {
    const [form, setForm] = useState(initial || {
        judul: '', ringkasan: '', konten: '', kategori: 'berita',
        is_published: false, published_at: '',
    })
    const [loading, setLoading] = useState(false)
    const [error, setError]     = useState('')

    async function handleSubmit(e) {
        e.preventDefault()
        setLoading(true)
        setError('')
        try {
            const res  = initial
                ? await api.berita.update(initial.id, form)
                : await api.berita.create(form)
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
                    <label>Judul</label>
                    <input
                        value={form.judul}
                        onChange={e => setForm(p => ({ ...p, judul: e.target.value }))}
                        required
                        placeholder="Judul artikel..."
                    />
                </div>

                <div className="adm-field">
                    <label>Kategori</label>
                    <select
                        value={form.kategori}
                        onChange={e => setForm(p => ({ ...p, kategori: e.target.value }))}
                    >
                        <option value="berita">Berita</option>
                        <option value="publikasi">Publikasi</option>
                    </select>
                </div>

                <div className="adm-field">
                    <label>Tanggal Publikasi</label>
                    <input
                        type="datetime-local"
                        value={form.published_at}
                        onChange={e => setForm(p => ({ ...p, published_at: e.target.value }))}
                    />
                </div>

                <div className="adm-field adm-form-grid__full">
                    <label>Ringkasan</label>
                    <textarea
                        rows={3}
                        value={form.ringkasan}
                        onChange={e => setForm(p => ({ ...p, ringkasan: e.target.value }))}
                        placeholder="Ringkasan singkat artikel..."
                    />
                </div>

                <div className="adm-field adm-form-grid__full">
                    <label>Konten</label>
                    <Editor value={form.konten} onChange={val => setForm(p => ({ ...p, konten: val }))} />
                </div>

                <div className="adm-checkbox-row">
                    <input
                        type="checkbox"
                        id="is_published"
                        checked={form.is_published}
                        onChange={e => setForm(p => ({ ...p, is_published: e.target.checked }))}
                    />
                    <label htmlFor="is_published">Publikasikan sekarang</label>
                </div>
            </div>

            {error && <p className="adm-form-error">{error}</p>}

            <div className="adm-form-actions">
                <button type="submit" disabled={loading} className="adm-btn adm-btn--primary">
                    {loading ? 'Menyimpan...' : initial ? 'Simpan Perubahan' : 'Buat Artikel'}
                </button>
                <button type="button" onClick={onCancel} className="adm-btn adm-btn--outline">
                    Batal
                </button>
            </div>
        </form>
    )
}

export default function AdminBerita({ initialView = 'list' }) {
    const [view, setView]       = useState(initialView)
    const [items, setItems]     = useState([])
    const [loading, setLoading] = useState(true)
    const [selected, setSelected] = useState(null)
    const [deleteId, setDeleteId] = useState(null)
    const [page, setPage]       = useState(1)
    const [lastPage, setLastPage] = useState(1)

    useEffect(() => { if (view === 'list') fetchList(1) }, [view])

    async function fetchList(p) {
        setLoading(true)
        const res  = await api.berita.list(`?page=${p}`)
        const data = await res.json()
        setItems(data.data ?? [])
        setLastPage(data.last_page ?? 1)
        setPage(p)
        setLoading(false)
    }

    async function handleDelete(id) {
        await api.berita.delete(id)
        setDeleteId(null)
        fetchList(page)
    }

    async function handleEdit(item) {
        const res  = await api.berita.show(item.id)
        const data = await res.json()
        setSelected(data.data)
        setView('form')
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
                <p className="adm-eyebrow">{selected ? 'Edit Artikel' : 'Artikel Baru'}</p>
                <h1 className="adm-page-title" style={{ marginBottom: 32 }}>
                    {selected ? selected.judul : 'Tulis artikel baru.'}
                </h1>
                <BeritaForm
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
                    <p className="adm-eyebrow">Kelola Konten</p>
                    <h1 className="adm-page-title">Berita & Publikasi</h1>
                </div>
                <button
                    onClick={() => { setSelected(null); setView('form') }}
                    className="adm-btn adm-btn--primary"
                >
                    + Artikel Baru
                </button>
            </div>

            {loading ? (
                <div className="adm-state">
                    <div className="adm-spinner" /> Memuat...
                </div>
            ) : items.length === 0 ? (
                <div className="adm-state adm-state--center">
                    <p className="adm-empty__text">Belum ada artikel.</p>
                    <button onClick={() => setView('form')} className="adm-btn adm-btn--outline adm-btn--sm">
                        Tulis artikel pertama ↗
                    </button>
                </div>
            ) : (
                <div className="adm-list">
                    {items.map((item, i) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: i * 0.04 }}
                            className={`adm-list-row${i > 0 ? ' adm-list__divider' : ''}`}
                        >
                            <div className="adm-list-row__body">
                                <div className="adm-list-row__badges">
                                    <span className={`adm-badge ${item.is_published ? 'adm-badge--published' : 'adm-badge--draft'}`}>
                                        {item.is_published ? 'Published' : 'Draft'}
                                    </span>
                                    <span className="adm-badge adm-badge--cat">{item.kategori}</span>
                                </div>
                                <h3 className="adm-list-row__title">{item.judul}</h3>
                                <p className="adm-list-row__meta">
                                    {item.published_at
                                        ? new Date(item.published_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
                                        : 'Belum dijadwalkan'}
                                </p>
                            </div>
                            <div className="adm-list-row__actions">
                                <button onClick={() => handleEdit(item)} className="adm-btn adm-btn--outline adm-btn--sm">
                                    Edit
                                </button>
                                <button onClick={() => setDeleteId(item.id)} className="adm-btn adm-btn--danger-outline adm-btn--sm">
                                    Hapus
                                </button>
                            </div>
                        </motion.div>
                    ))}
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
                        <h3 className="adm-modal__title">Hapus artikel ini?</h3>
                        <p className="adm-modal__desc">Tindakan ini tidak dapat dibatalkan.</p>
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
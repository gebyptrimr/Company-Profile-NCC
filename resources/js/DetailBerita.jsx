import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

export default function DetailBerita() {
    const { slug } = useParams()
    const [berita, setBerita] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    useEffect(() => {
        const controller = new AbortController()
        setLoading(true)
        setError(false)
        setBerita(null)
        window.scrollTo(0, 0)

        async function fetchBerita() {
            try {
                const res = await fetch(
                    `/api/berita/${encodeURIComponent(slug)}`,
                    { signal: controller.signal }
                )
                if (!res.ok) throw new Error()
                const result = await res.json()
                setBerita(result.data)
            } catch (err) {
                if (err.name !== 'AbortError') setError(true)
            } finally {
                if (!controller.signal.aborted) setLoading(false)
            }
        }

        fetchBerita()
        return () => controller.abort()
    }, [slug])

    const formattedDate = berita?.published_at
        ? new Date(berita.published_at).toLocaleDateString('id-ID', {
            day: 'numeric', month: 'long', year: 'numeric',
        })
        : null

    if (loading) {
        return (
            <div className="ncc-page dtl-loading">
                <motion.div
                    className="pub-spinner dtl-loading__spinner"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                />
                <p className="ncc-body">Memuat artikel...</p>
            </div>
        )
    }

    if (error || !berita) {
        return (
            <div className="ncc-page dtl-error">
                <Navbar />
                <div className="ncc-container dtl-error__inner">
                    <span className="dtl-error__code">404</span>
                    <p className="ncc-eyebrow">Nusa Charta Center</p>
                    <h1 className="ncc-heading-lg dtl-error__title">
                        Artikel tidak ditemukan.
                    </h1>
                    <p className="ncc-body dtl-error__desc">
                        Artikel yang kamu cari mungkin sudah dipindahkan
                        atau tidak lagi tersedia.
                    </p>
                    <Link to="/publikasi" className="pub-read-link">
                        Kembali ke publikasi
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                            <path d="M3 13L13 3M13 3H5M13 3V11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </Link>
                </div>
                <Footer />
            </div>
        )
    }

    return (
        <div className="ncc-page">
            <Navbar />

            {/* HERO */}
            <section className="ncc-page-hero dtl-hero">
                <div className="ncc-container ncc-page-hero__inner">
                    <motion.div
                        className="dtl-breadcrumb"
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Link to="/">Beranda</Link>
                        <span className="dtl-breadcrumb__sep">/</span>
                        <Link to="/publikasi">Publikasi</Link>
                        <span className="dtl-breadcrumb__sep">/</span>
                        <span>Artikel</span>
                    </motion.div>

                    <motion.div
                        className="dtl-meta"
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <span className="pub-cat">{berita.kategori || 'Publikasi'}</span>
                        {formattedDate && (
                            <>
                                <span className="pub-meta-sep" />
                                <time className="pub-date">{formattedDate}</time>
                            </>
                        )}
                    </motion.div>

                    <motion.h1
                        className="ncc-heading-xl ncc-heading-xl--light dtl-title"
                        initial={{ opacity: 0, y: 32 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                    >
                        {berita.judul}
                    </motion.h1>

                    {berita.ringkasan && (
                        <motion.p
                            className="ncc-body ncc-body--light dtl-summary"
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.3 }}
                        >
                            {berita.ringkasan}
                        </motion.p>
                    )}

                    <motion.div
                        className="dtl-author"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.45 }}
                    >
                        <div className="dtl-author__mark">NC</div>
                        <div>
                            <p className="dtl-author__name">Nusa Charta Center</p>
                            <span className="dtl-author__role">Editorial</span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* THUMBNAIL */}
            {berita.thumbnail && (
                <motion.div
                    className="dtl-cover"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="ncc-container">
                        <figure className="dtl-cover__figure">
                            <img
                                src={`/storage/${berita.thumbnail}`}
                                alt={berita.judul}
                            />
                        </figure>
                    </div>
                </motion.div>
            )}

            {/* ARTICLE */}
            <article className="dtl-article">
                <div className="ncc-container dtl-article__layout">
                    <aside className="dtl-aside">
                        <div className="dtl-aside__inner">
                            <span className="dtl-aside__line" />
                            <p className="dtl-aside__label">Perspektif</p>
                            <span className="dtl-aside__org">Nusa Charta Center</span>
                        </div>
                    </aside>

                    <div className="dtl-article__body">
                        {berita.konten && (
                            <div
                                className="article-content"
                                dangerouslySetInnerHTML={{ __html: berita.konten }}
                            />
                        )}

                        {/* CLOSING */}
                        <div className="dtl-closing">
                            <div className="dtl-closing__copy">
                                <span className="ncc-eyebrow">Nusa Charta Center</span>
                                <h2 className="ncc-heading-lg dtl-closing__heading">
                                    Gagasan untuk<br /><em>perubahan.</em>
                                </h2>
                            </div>
                            <Link to="/publikasi" className="pub-read-link">
                                Jelajahi publikasi
                                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                                    <path d="M3 13L13 3M13 3H5M13 3V11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                </div>
            </article>

            <Footer />
        </div>
    )
}
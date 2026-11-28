import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

function Reveal({ children, delay = 0, className = '' }) {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: '-72px' })
    return (
        <motion.div
            ref={ref}
            className={className}
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay }}
        >
            {children}
        </motion.div>
    )
}

const KATEGORI = [
    { value: 'semua',     label: 'Semua' },
    { value: 'berita',    label: 'Berita' },
    { value: 'publikasi', label: 'Publikasi' },
]

function formatDate(date, long = false) {
    if (!date) return ''
    return new Date(date).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: long ? 'long' : 'short',
        year: 'numeric',
    })
}

function Thumbnail({ item, className = '' }) {
    if (item.thumbnail) {
        return (
            <img
                src={`/storage/${item.thumbnail}`}
                alt={item.judul}
                className={className}
                loading="lazy"
            />
        )
    }
    return (
        <div className={`pub-placeholder ${className}`}>
            <span className="pub-placeholder__mark">NC</span>
        </div>
    )
}

export default function Publikasi() {
    const [items, setItems] = useState([])
    const [loading, setLoading] = useState(true)
    const [loadingMore, setLoadingMore] = useState(false)
    const [error, setError] = useState('')
    const [retry, setRetry] = useState(0)
    const [kategori, setKategori] = useState('semua')
    const [page, setPage] = useState(1)
    const [lastPage, setLastPage] = useState(1)

    useEffect(() => {
        const controller = new AbortController()

        async function loadData() {
            setLoading(true)
            setError('')
            setItems([])
            setPage(1)

            const url = kategori === 'semua'
                ? '/api/berita?page=1'
                : `/api/berita?page=1&kategori=${encodeURIComponent(kategori)}`

            try {
                const res = await fetch(url, { signal: controller.signal })
                if (!res.ok) throw new Error('Gagal mengambil data publikasi.')
                const result = await res.json()
                setItems(result.data ?? [])
                setLastPage(result.last_page ?? 1)
            } catch (err) {
                if (err.name !== 'AbortError') setError(err.message || 'Terjadi kesalahan.')
            } finally {
                if (!controller.signal.aborted) setLoading(false)
            }
        }

        loadData()
        return () => controller.abort()
    }, [kategori, retry])

    async function handleLoadMore() {
        if (loadingMore || page >= lastPage) return
        setLoadingMore(true)
        setError('')
        const nextPage = page + 1
        const url = kategori === 'semua'
            ? `/api/berita?page=${nextPage}`
            : `/api/berita?page=${nextPage}&kategori=${encodeURIComponent(kategori)}`
        try {
            const res = await fetch(url)
            if (!res.ok) throw new Error('Gagal memuat publikasi berikutnya.')
            const result = await res.json()
            setItems(prev => [...prev, ...(result.data ?? [])])
            setPage(nextPage)
            setLastPage(result.last_page ?? lastPage)
        } catch (err) {
            setError(err.message || 'Terjadi kesalahan.')
        } finally {
            setLoadingMore(false)
        }
    }

    const featured = items[0]
    const rest = items.slice(1)

    return (
        <div className="ncc-page">
            <Navbar />

            {/* HERO */}
            <section className="ncc-page-hero">
                <div className="ncc-container ncc-page-hero__inner">
                    <Reveal>
                        <p className="ncc-eyebrow ncc-eyebrow--light">
                            Dari ruang redaksi
                        </p>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <h1 className="ncc-heading-xl ncc-heading-xl--light">
                            Wawasan &<br /><em>Publikasi.</em>
                        </h1>
                    </Reveal>
                    <Reveal delay={0.2}>
                        <p className="ncc-body ncc-body--light ncc-hero-desc">
                            Perspektif, gagasan, dan informasi pilihan dari Nusa Charta Center
                            untuk memahami isu pendidikan dengan sudut pandang yang lebih luas.
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* KONTEN */}
            <section className="ncc-section ncc-bg-paper">
                <div className="ncc-container">

                    {/* Intro */}
                    <Reveal>
                        <div className="pub-intro">
                            <div>
                                <p className="ncc-eyebrow">Arsip pengetahuan</p>
                                <h2 className="ncc-heading-lg">
                                    Ide yang layak<br /><em>untuk dibaca.</em>
                                </h2>
                            </div>
                            <p className="ncc-body pub-intro__desc">
                                Temukan berbagai informasi, berita, dan publikasi yang merekam
                                gagasan serta kontribusi Nusa Charta Center.
                            </p>
                        </div>
                    </Reveal>

                    {/* Filter */}
                    <div className="pub-filter">
                        <div className="pub-filter__tabs">
                            {KATEGORI.map(item => (
                                <button
                                    key={item.value}
                                    onClick={() => setKategori(item.value)}
                                    className={`pub-filter__btn${kategori === item.value ? ' pub-filter__btn--active' : ''}`}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                        <span className="pub-filter__count">
                            {loading ? 'Memuat konten' : `${items.length} konten tersedia`}
                        </span>
                    </div>

                    {/* Loading */}
                    {loading && (
                        <div className="pub-state">
                            <motion.div
                                className="pub-spinner"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                            />
                            <span>Memuat publikasi...</span>
                        </div>
                    )}

                    {/* Error */}
                    {!loading && error && (
                        <div className="pub-state pub-state--error">
                            <p>{error}</p>
                            <button
                                className="pub-retry"
                                onClick={() => setRetry(p => p + 1)}
                            >
                                Coba lagi
                                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                                    <path d="M3 13L13 3M13 3H5M13 3V11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                        </div>
                    )}

                    {/* Empty */}
                    {!loading && !error && items.length === 0 && (
                        <div className="pub-empty">
                            <span className="pub-empty__mark">NC</span>
                            <h3 className="pub-empty__title">Belum ada publikasi.</h3>
                            <p className="ncc-body">
                                Konten untuk kategori ini belum tersedia. Silakan kunjungi kembali nanti.
                            </p>
                        </div>
                    )}

                    {/* Featured */}
                    {!loading && !error && featured && (
                        <Reveal>
                            <Link to={`/berita/${featured.slug}`} className="pub-featured">
                                <div className="pub-featured__visual">
                                    <Thumbnail item={featured} className="pub-featured__img" />
                                    <div className="pub-featured__overlay" />
                                    <span className="pub-featured__index">01 / EDITOR'S CHOICE</span>
                                    <div className="pub-featured__visual-bottom">
                                        <span>NUSA CHARTA CENTER</span>
                                        <span>EST. KNOWLEDGE</span>
                                    </div>
                                </div>
                                <div className="pub-featured__body">
                                    <div className="pub-featured__meta">
                                        <span className="pub-cat">{featured.kategori || 'Publikasi'}</span>
                                        <span className="pub-meta-sep" />
                                        <span className="pub-date">
                                            {formatDate(featured.published_at, true) || 'Nusa Charta Center'}
                                        </span>
                                    </div>
                                    <h2 className="pub-featured__title">{featured.judul}</h2>
                                    <p className="pub-featured__summary">
                                        {featured.ringkasan || 'Jelajahi publikasi terbaru dari Nusa Charta Center.'}
                                    </p>
                                    <div className="pub-featured__footer">
                                        <span className="pub-read-link">
                                            Baca selengkapnya
                                            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                                                <path d="M3 13L13 3M13 3H5M13 3V11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </span>
                                        <span className="pub-featured__num">01</span>
                                    </div>
                                </div>
                            </Link>
                        </Reveal>
                    )}

                    {/* Grid */}
                    {!loading && !error && rest.length > 0 && (
                        <div className="pub-grid">
                            {rest.map((item, i) => (
                                <Reveal key={item.id} delay={(i % 3) * 0.08}>
                                    <Link to={`/berita/${item.slug}`} className="pub-card">
                                        <div className="pub-card__visual">
                                            <Thumbnail item={item} className="pub-card__img" />
                                            <span className="pub-card__num">
                                                {String(i + 2).padStart(2, '0')}
                                            </span>
                                            <span className="pub-card__arrow">
                                                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                                                    <path d="M3 13L13 3M13 3H5M13 3V11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span>
                                        </div>
                                        <div className="pub-card__body">
                                            <div className="pub-card__meta">
                                                <span className="pub-cat">{item.kategori || 'Publikasi'}</span>
                                                <span className="pub-date">{formatDate(item.published_at)}</span>
                                            </div>
                                            <h3 className="pub-card__title">{item.judul}</h3>
                                            <p className="pub-card__summary">
                                                {item.ringkasan || 'Baca selengkapnya mengenai informasi dan gagasan dari Nusa Charta Center.'}
                                            </p>
                                            <span className="pub-read-link pub-card__read">
                                                Baca artikel
                                                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                                                    <path d="M3 13L13 3M13 3H5M13 3V11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span>
                                        </div>
                                    </Link>
                                </Reveal>
                            ))}
                        </div>
                    )}

                    {/* Load More */}
                    {!loading && !error && items.length > 0 && page < lastPage && (
                        <div className="pub-load-more">
                            <button
                                onClick={handleLoadMore}
                                disabled={loadingMore}
                                className="pub-load-btn"
                            >
                                {loadingMore ? (
                                    <>
                                        <motion.span
                                            className="pub-spinner"
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                        />
                                        Memuat...
                                    </>
                                ) : (
                                    <>
                                        Muat lebih banyak
                                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                                            <path d="M8 3v10M3 8l5 5 5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </>
                                )}
                            </button>
                        </div>
                    )}

                    {/* End note */}
                    {!loading && !error && items.length > 1 && page >= lastPage && (
                        <div className="pub-end-note">
                            <span className="pub-end-note__line" />
                            Semua publikasi sudah ditampilkan
                            <span className="pub-end-note__line" />
                        </div>
                    )}
                </div>
            </section>

            {/* CTA */}
            <section className="ncc-section ncc-bg-paper">
                <div className="ncc-container">
                    <Reveal>
                        <div className="ncc-cta-block">
                            <div className="ncc-cta-block__inner">
                                <div>
                                    <p className="ncc-eyebrow ncc-eyebrow--light">
                                        Terhubung dengan kami
                                    </p>
                                    <h2 className="ncc-heading-lg ncc-heading-lg--light ncc-cta-heading">
                                        Setiap gagasan<br /><em>membuka kemungkinan.</em>
                                    </h2>
                                    <p className="ncc-body ncc-body--light pub-cta-desc">
                                        Kenali lebih jauh berbagai program dan kontribusi
                                        Nusa Charta Center dalam pengembangan pendidikan.
                                    </p>
                                </div>
                                <div className="ncc-cta-block__actions">
                                    <Link to="/tentang-kami" className="hp2-btn hp2-btn--light">
                                        Mengenal Lembaga
                                    </Link>
                                    <Link to="/#kontak" className="hp2-btn hp2-btn--outline">
                                        Hubungi Kami
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                            <path d="M3 13L13 3M13 3H5M13 3V11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <Footer />
        </div>
    )
}
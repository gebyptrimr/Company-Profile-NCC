import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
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
    { value: 'kegiatan',  label: 'Kegiatan' },
    { value: 'seminar',   label: 'Seminar' },
    { value: 'pelatihan', label: 'Pelatihan' },
    { value: 'lainnya',   label: 'Lainnya' },
]

function FotoItem({ item, onOpen }) {
    const [hovered, setHovered] = useState(false)

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="gal-foto-item"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={() => onOpen(item.kegiatan, item.fotoIndex)}
        >
            <img
                src={`/storage/${item.foto}`}
                alt={item.kegiatan.judul}
                loading="eager"
                className="gal-foto-item__img"
                style={{ transform: hovered ? 'scale(1.035)' : 'scale(1)' }}
            />
            <div
                className="gal-foto-item__overlay"
                style={{ opacity: hovered ? 1 : 0 }}
            />
            <div
                className="gal-foto-item__info"
                style={{
                    opacity: hovered ? 1 : 0,
                    transform: hovered ? 'translateY(0)' : 'translateY(12px)',
                }}
            >
                <p className="gal-foto-item__title">{item.kegiatan.judul}</p>
                <p className="gal-foto-item__count">
                    {item.kegiatan.fotos?.length || 0} foto · Klik untuk melihat album
                </p>
            </div>
        </motion.div>
    )
}

function MasonryGaleri({ items, onOpen }) {
    const containerRef = useRef(null)
    const [containerWidth, setContainerWidth] = useState(0)
    const [ratios, setRatios] = useState({})

    const rawFotos = items.flatMap(item =>
        (item.fotos || []).map((foto, fotoIndex) => ({
            ...foto,
            kegiatan: item,
            fotoIndex,
        }))
    )

    useEffect(() => {
        const element = containerRef.current
        if (!element) return
        const updateWidth = () => setContainerWidth(element.getBoundingClientRect().width)
        updateWidth()
        const observer = new ResizeObserver(updateWidth)
        observer.observe(element)
        return () => observer.disconnect()
    }, [])

    const handleImageLoad = useCallback((key, width, height) => {
        const ratio = width > 0 && height > 0 ? width / height : 0.75
        setRatios(prev => prev[key] !== undefined ? prev : { ...prev, [key]: ratio })
    }, [])

    const allLoaded = rawFotos.every(foto => {
        const key = `${foto.kegiatan.id}-${foto.id}`
        return ratios[key] !== undefined
    })

    if (rawFotos.length === 0) return null

    const columnCount =
        containerWidth < 560 ? 2 :
        containerWidth < 800 ? 3 :
        containerWidth < 1100 ? 4 : 5

    const columns = Array.from({ length: columnCount }, () => [])
    const columnHeights = Array(columnCount).fill(0)
    const gap = 12
    const columnWidth = containerWidth > 0
        ? (containerWidth - gap * (columnCount - 1)) / columnCount
        : 200

    if (allLoaded) {
        rawFotos.forEach(foto => {
            const key = `${foto.kegiatan.id}-${foto.id}`
            const ratio = ratios[key] || 0.75
            const estimatedHeight = columnWidth / ratio
            let shortestColumn = 0
            for (let i = 1; i < columnCount; i++) {
                if (columnHeights[i] < columnHeights[shortestColumn]) shortestColumn = i
            }
            columns[shortestColumn].push({ ...foto, ratio })
            columnHeights[shortestColumn] += estimatedHeight + gap
        })
    }

    return (
        <div ref={containerRef}>
            <div className="gal-preloader" aria-hidden="true">
                {rawFotos.map(foto => {
                    const key = `${foto.kegiatan.id}-${foto.id}`
                    if (ratios[key] !== undefined) return null
                    return (
                        <img
                            key={key}
                            src={`/storage/${foto.foto}`}
                            alt=""
                            onLoad={e => handleImageLoad(key, e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)}
                            onError={() => handleImageLoad(key, 3, 4)}
                        />
                    )
                })}
            </div>

            {!allLoaded && (
                <div
                    className="gal-skeleton"
                    style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }}
                >
                    {rawFotos.slice(0, columnCount * 2).map((foto, i) => (
                        <div
                            key={`${foto.kegiatan.id}-${foto.id}`}
                            className="gal-skeleton__item"
                            style={{ height: `${160 + (i % 3) * 65}px` }}
                        />
                    ))}
                </div>
            )}

            {allLoaded && (
                <motion.div
                    layout
                    className="gal-masonry"
                    style={{
                        gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))`,
                        gap: `${gap}px`,
                    }}
                >
                    {columns.map((column, colIndex) => (
                        <div
                            key={`col-${colIndex}`}
                            className="gal-masonry__col"
                            style={{ gap: `${gap}px` }}
                        >
                            {column.map(foto => (
                                <FotoItem
                                    key={`${foto.kegiatan.id}-${foto.id}`}
                                    item={foto}
                                    onOpen={onOpen}
                                />
                            ))}
                        </div>
                    ))}
                </motion.div>
            )}
        </div>
    )
}

export default function Galeri() {
    const [items, setItems] = useState([])
    const [loading, setLoading] = useState(true)
    const [loadingMore, setLoadingMore] = useState(false)
    const [error, setError] = useState('')
    const [kategori, setKategori] = useState('semua')
    const [page, setPage] = useState(1)
    const [lastPage, setLastPage] = useState(1)
    const [lightbox, setLightbox] = useState(null)
    const [lightboxIndex, setLightboxIndex] = useState(0)

    useEffect(() => {
        setLoading(true)
        setItems([])
        setPage(1)
        fetchData(1, kategori, true)
    }, [kategori])

    useEffect(() => {
        function handleKey(e) {
            if (!lightbox) return
            if (e.key === 'Escape') closeLightbox()
            if (e.key === 'ArrowRight') nextFoto()
            if (e.key === 'ArrowLeft') prevFoto()
        }
        window.addEventListener('keydown', handleKey)
        return () => window.removeEventListener('keydown', handleKey)
    }, [lightbox, lightboxIndex])

    function fetchData(p, kat, reset = false) {
        const url = kat === 'semua'
            ? `/api/galeri?page=${p}`
            : `/api/galeri?page=${p}&kategori=${kat}`

        fetch(url)
            .then(r => r.ok ? r.json() : Promise.reject('Gagal mengambil data'))
            .then(result => {
                const newItems = result.data ?? []
                setItems(prev => reset ? newItems : [...prev, ...newItems])
                setLastPage(result.last_page ?? 1)
                setPage(p)
            })
            .catch(err => setError(String(err)))
            .finally(() => { setLoading(false); setLoadingMore(false) })
    }

    function handleLoadMore() {
        setLoadingMore(true)
        fetchData(page + 1, kategori)
    }

    function openLightbox(item, index = 0) {
        setLightbox(item)
        setLightboxIndex(index)
        document.body.style.overflow = 'hidden'
    }

    function closeLightbox() {
        setLightbox(null)
        document.body.style.overflow = ''
    }

    function nextFoto() {
        if (!lightbox) return
        setLightboxIndex(i => (i + 1) % lightbox.fotos.length)
    }

    function prevFoto() {
        if (!lightbox) return
        setLightboxIndex(i => (i - 1 + lightbox.fotos.length) % lightbox.fotos.length)
    }

    return (
        <div className="ncc-page">
            <Navbar />

            {/* HERO */}
            <section className="ncc-page-hero">
                <div className="ncc-container ncc-page-hero__inner">
                    <Reveal>
                        <p className="ncc-eyebrow ncc-eyebrow--light">
                            Dokumentasi Kegiatan
                        </p>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <h1 className="ncc-heading-xl ncc-heading-xl--light">
                            Galeri<br /><em>Kegiatan.</em>
                        </h1>
                    </Reveal>
                    <Reveal delay={0.2}>
                        <p className="ncc-body ncc-body--light ncc-hero-desc">
                            Dokumentasi visual dari berbagai program, pelatihan, seminar,
                            dan kegiatan yang diselenggarakan oleh Nusa Charta Center.
                        </p>
                    </Reveal>
                    <Reveal delay={0.3}>
                        <div className="gal-filter-hero">
                            {KATEGORI.map(k => (
                                <button
                                    key={k.value}
                                    onClick={() => setKategori(k.value)}
                                    className={`gal-filter-hero__btn${kategori === k.value ? ' gal-filter-hero__btn--active' : ''}`}
                                >
                                    {k.label}
                                </button>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* GRID */}
            <section className="ncc-section ncc-bg-paper">
                <div className="ncc-container">
                    {loading && (
                        <div className="pub-state">
                            <motion.div
                                className="pub-spinner"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                            />
                            <span>Memuat galeri...</span>
                        </div>
                    )}

                    {error && (
                        <div className="pub-state pub-state--error">
                            <p>{error}</p>
                        </div>
                    )}

                    {!loading && !error && items.length === 0 && (
                        <div className="pub-empty">
                            <span className="pub-empty__mark">NC</span>
                            <h3 className="pub-empty__title">Belum ada kegiatan.</h3>
                            <p className="ncc-body">Konten belum tersedia. Silakan kunjungi kembali nanti.</p>
                        </div>
                    )}

                    {!loading && !error && items.length > 0 && (
                        <MasonryGaleri items={items} onOpen={openLightbox} />
                    )}

                    {!loading && !error && page < lastPage && (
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
                </div>
            </section>

            {/* LIGHTBOX */}
            <AnimatePresence>
                {lightbox && lightbox.fotos?.length > 0 && (
                    <motion.div
                        className="gal-lightbox"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeLightbox}
                    >
                        <div className="gal-lightbox__header" onClick={e => e.stopPropagation()}>
                            <div>
                                <p className="gal-lightbox__cat">{lightbox.kategori}</p>
                                <h3 className="gal-lightbox__title">{lightbox.judul}</h3>
                            </div>
                            <div className="gal-lightbox__controls">
                                <span className="gal-lightbox__count">
                                    {lightboxIndex + 1} / {lightbox.fotos.length}
                                </span>
                                <button className="gal-lightbox__close" onClick={closeLightbox}>
                                    Tutup
                                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                                        <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div className="gal-lightbox__stage" onClick={e => e.stopPropagation()}>
                            <button className="gal-lightbox__nav gal-lightbox__nav--prev" onClick={prevFoto}>
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                    <path d="M11 3L5 9l6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>

                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={lightboxIndex}
                                    className="gal-lightbox__img"
                                    src={`/storage/${lightbox.fotos[lightboxIndex].foto}`}
                                    alt=""
                                    initial={{ opacity: 0, scale: 0.97 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.97 }}
                                    transition={{ duration: 0.3 }}
                                />
                            </AnimatePresence>

                            <button className="gal-lightbox__nav gal-lightbox__nav--next" onClick={nextFoto}>
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                    <path d="M7 3l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                        </div>

                        <div className="gal-lightbox__strip" onClick={e => e.stopPropagation()}>
                            {lightbox.fotos.map((foto, i) => (
                                <button
                                    key={foto.id}
                                    onClick={() => setLightboxIndex(i)}
                                    className={`gal-lightbox__thumb${i === lightboxIndex ? ' gal-lightbox__thumb--active' : ''}`}
                                >
                                    <img src={`/storage/${foto.foto}`} alt="" />
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <Footer />
        </div>
    )
}
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import * as THREE from 'three'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// ─── CONSTANTS ───────────────────────────────────────────────
const PROGRAMS = [
    {
        number: '01',
        label: 'Pelatihan & Workshop',
        meta: 'Capacity Building',
        desc: 'Program peningkatan kompetensi berbasis praktik untuk guru, dosen, dan tenaga kependidikan.',
    },
    {
        number: '02',
        label: 'Penelitian & Publikasi',
        meta: 'Research',
        desc: 'Riset pendidikan berstandar ilmiah dengan output publikasi nasional dan internasional.',
    },
    {
        number: '03',
        label: 'Asesmen & Evaluasi',
        meta: 'Assessment',
        desc: 'Pengembangan instrumen asesmen dan evaluasi mutu pendidikan berbasis data.',
    },
    {
        number: '04',
        label: 'Konsultasi & Pendampingan',
        meta: 'Consulting',
        desc: 'Pendampingan strategis bagi institusi pendidikan dalam transformasi dan pengembangan kapasitas.',
    },
    {
        number: '05',
        label: 'Inovasi Kurikulum & Teknologi',
        meta: 'EdTech Innovation',
        desc: 'Integrasi teknologi pembelajaran dan inovasi kurikulum untuk ekosistem pendidikan adaptif.',
    },
]

const TICKER_ITEMS = [
    'Pendidikan Berkualitas',
    'Penelitian Berbasis Bukti',
    'Inovasi Pedagogi',
    'Transformasi Digital',
    'Kolaborasi Strategis',
    'Asesmen Komprehensif',
    'Pengembangan Kompetensi',
    'Ekosistem Inklusif',
]

// ─── THREE.JS PARTICLE FIELD ─────────────────────────────────
function ParticleField({ canvasRef }) {
    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const renderer = new THREE.WebGLRenderer({
            canvas,
            antialias: true,
            alpha: true,
        })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        renderer.setSize(canvas.offsetWidth, canvas.offsetHeight)

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(
            60,
            canvas.offsetWidth / canvas.offsetHeight,
            0.1,
            1000
        )
        camera.position.z = 5

        // Particle geometry
        const COUNT = 1800
        const positions = new Float32Array(COUNT * 3)
        const colors = new Float32Array(COUNT * 3)
        const speeds = new Float32Array(COUNT)
        const phases = new Float32Array(COUNT)

        const colorA = new THREE.Color('#8d2028') // maroon
        const colorB = new THREE.Color('#b99a43') // gold
        const colorC = new THREE.Color('#faf8f2') // paper white

        for (let i = 0; i < COUNT; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 14
            positions[i * 3 + 1] = (Math.random() - 0.5) * 8
            positions[i * 3 + 2] = (Math.random() - 0.5) * 4

            speeds[i] = 0.0003 + Math.random() * 0.0006
            phases[i] = Math.random() * Math.PI * 2

            const t = Math.random()
            const col =
                t < 0.5
                    ? colorA.clone().lerp(colorB, t * 2)
                    : colorB.clone().lerp(colorC, (t - 0.5) * 2)

            colors[i * 3] = col.r
            colors[i * 3 + 1] = col.g
            colors[i * 3 + 2] = col.b
        }

        const geometry = new THREE.BufferGeometry()
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

        const material = new THREE.PointsMaterial({
            size: 0.028,
            vertexColors: true,
            transparent: true,
            opacity: 0.72,
            sizeAttenuation: true,
        })

        const particles = new THREE.Points(geometry, material)
        scene.add(particles)

        // Mouse parallax
        let mouseX = 0
        let mouseY = 0
        const handleMouse = (e) => {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 2
            mouseY = -(e.clientY / window.innerHeight - 0.5) * 2
        }
        window.addEventListener('mousemove', handleMouse)

        // Resize
        const handleResize = () => {
            const w = canvas.offsetWidth
            const h = canvas.offsetHeight
            camera.aspect = w / h
            camera.updateProjectionMatrix()
            renderer.setSize(w, h)
        }
        window.addEventListener('resize', handleResize)

        // Animation loop — Perlin-like noise via sin/cos layering
        let frame = 0
        const posArray = geometry.attributes.position.array

        const animate = () => {
            frame++
            const t = frame * 0.001

            for (let i = 0; i < COUNT; i++) {
                const ix = i * 3
                const phase = phases[i]
                const speed = speeds[i]

                // Layered sine waves simulate noise field flow
                posArray[ix] +=
                    Math.sin(t * speed * 1.1 + phase) * 0.0012 +
                    Math.cos(t * speed * 0.7 + phase * 1.3) * 0.0008

                posArray[ix + 1] +=
                    Math.cos(t * speed * 0.9 + phase * 0.8) * 0.001 +
                    Math.sin(t * speed * 1.4 + phase * 0.5) * 0.0006

                // Wrap boundaries
                if (posArray[ix] > 7) posArray[ix] = -7
                if (posArray[ix] < -7) posArray[ix] = 7
                if (posArray[ix + 1] > 4) posArray[ix + 1] = -4
                if (posArray[ix + 1] < -4) posArray[ix + 1] = 4
            }

            geometry.attributes.position.needsUpdate = true

            // Subtle mouse parallax on camera
            camera.position.x += (mouseX * 0.3 - camera.position.x) * 0.03
            camera.position.y += (mouseY * 0.2 - camera.position.y) * 0.03
            camera.lookAt(scene.position)

            // Slow particle group rotation
            particles.rotation.z += 0.00008

            renderer.render(scene, camera)
            rafId = requestAnimationFrame(animate)
        }

        let rafId = requestAnimationFrame(animate)

        return () => {
            cancelAnimationFrame(rafId)
            window.removeEventListener('mousemove', handleMouse)
            window.removeEventListener('resize', handleResize)
            geometry.dispose()
            material.dispose()
            renderer.dispose()
        }
    }, [canvasRef])

    return null
}

// ─── PROGRAM ROW ─────────────────────────────────────────────
function ProgramRow({ item, index }) {
    const [hovered, setHovered] = useState(false)

    return (
        <motion.div
            className="hp2-program-row"
            data-hovered={hovered}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
            <span className="hp2-program-row__num">{item.number}</span>
            <div className="hp2-program-row__body">
                <span className="hp2-program-row__meta">{item.meta}</span>
                <h3 className="hp2-program-row__title">{item.label}</h3>
                <AnimatePresence>
                    {hovered && (
                        <motion.p
                            className="hp2-program-row__desc"
                            initial={{ opacity: 0, height: 0, marginTop: 0 }}
                            animate={{ opacity: 1, height: 'auto', marginTop: 10 }}
                            exit={{ opacity: 0, height: 0, marginTop: 0 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                        >
                            {item.desc}
                        </motion.p>
                    )}
                </AnimatePresence>
            </div>
            <motion.div
                className="hp2-program-row__arrow"
                animate={{ rotate: hovered ? 45 : 0 }}
                transition={{ duration: 0.25 }}
            >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M3 15L15 3M15 3H6M15 3V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </motion.div>
        </motion.div>
    )
}

// ─── MAIN COMPONENT ──────────────────────────────────────────
export default function Home() {
    const canvasRef = useRef(null)
    const heroRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end start'],
    })
    const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
    const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

    // Lenis smooth scroll init
    useEffect(() => {
        let lenis
        import('lenis').then(({ default: Lenis }) => {
            lenis = new Lenis({ lerp: 0.08, smooth: true })
            const raf = (time) => {
                lenis.raf(time)
                requestAnimationFrame(raf)
            }
            requestAnimationFrame(raf)
        })
        return () => lenis?.destroy()
    }, [])

    return (
        <div className="hp2">
            <Navbar />

{/* ── HERO ── */}

<section className="hp3-hero" ref={heroRef}>
    <motion.div
        className="hp3-hero__inner"
        style={{ opacity: heroOpacity, y: heroY }}
    >
        {/* EYEBROW */}
        <motion.div
            className="hp3-hero__eyebrow"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
            <span className="hp2-status-dot" />
            Nusa Charta Center · Est. 2025 · Independen
        </motion.div>

        {/* HEADLINE: COMPANY NAME + TAGLINE */}
        <div className="hp2-hero__headline-wrap">

            <motion.h1
                className="hp2-hero__headline"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    duration: 0.9,
                    delay: 0.35,
                    ease: [0.22, 1, 0.36, 1],
                }}
            >
                Nusa Charta Center
            </motion.h1>

            <motion.h2
                className="hp3-hero__tagline"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    duration: 0.8,
                    delay: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                }}
            >
                Riset yang Mengubah Ruang Kelas
            </motion.h2>

        </div>

        {/* DESCRIPTION + BUTTONS */}
        <motion.div
            className="hp3-hero__bottom"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
            <p className="hp3-hero__desc">
                Lembaga independen untuk transformasi dan peningkatan
                mutu pendidikan Indonesia — berbasis data, bukti, dan inovasi.
            </p>

            <div className="hp2-hero__actions">
                <Link to="/tentang-kami" className="hp2-btn hp2-btn--light">
                    Kenali NCC
                </Link>

                <Link to="/program" className="hp2-btn hp2-btn--outline">
                    Program Kami
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M3 13L13 3M13 3H5M13 3V11"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </Link>
            </div>
        </motion.div>

        {/* PHOTO CARDS: TETAP SEPERTI SEMULA */}
        <motion.div
            className="hp3-hero__cards"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
        >
            {[
                { src: '/image/galeri-1.jpg', rotate: -18, x: -260, y: 10, z: 1, label: 'FGD Assessment' },
                { src: '/image/galeri-2.jpg', rotate: -9, x: -150, y: -10, z: 2, label: 'Foto Bersama' },
                { src: '/image/galeri-3.jpg', rotate: -2, x: -40, y: 15, z: 3, label: 'Sesi Pelatihan' },
                { src: '/image/galeri-4.jpg', rotate: 7, x: 70, y: -8, z: 4, label: 'Workshop' },
                { src: '/image/galeri-5.jpg', rotate: 15, x: 180, y: 12, z: 5, label: 'Presentasi' },
                { src: '/image/galeri-6.jpg', rotate: 24, x: 290, y: -5, z: 6, label: 'Diskusi' },
            ].map((card, i) => (
                <motion.div
                    key={i}
                    className="hp3-photo-card"
                    style={{
                        rotate: card.rotate,
                        x: card.x,
                        y: card.y,
                        zIndex: card.z,
                    }}
                    whileHover={{
                        y: card.y - 24,
                        scale: 1.06,
                        zIndex: 10,
                        transition: { duration: 0.3, ease: 'easeOut' },
                    }}
                >
                    <img src={card.src} alt={card.label} />
                    <span className="hp3-photo-card__label">
                        {card.label}
                    </span>
                </motion.div>
            ))}
        </motion.div>
    </motion.div>

    {/* SCROLL INDICATOR */}
    <motion.div
        className="hp2-scroll-cue"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
    >
        <span className="hp2-scroll-cue__line" />
        Scroll
    </motion.div>
</section>

            {/* ── TICKER ── */}
            <div className="hp2-ticker">
                <div className="hp2-ticker__track">
                    {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
                        <span key={i} className="hp2-ticker__item">
                            {item}
                            <span className="hp2-ticker__sep">×</span>
                        </span>
                    ))}
                </div>
            </div>

           {/* ── ABOUT ── */}
<section className="hp2-about">
    <div className="hp2-container">
        {/* TOP SPLIT: foto + teks */}
        <div className="ab2-split">
            {/* Foto kiri */}
            <motion.div
                className="ab2-photo"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
                <img src="/image/about-photo.png" alt="NCC Research" />
            </motion.div>

            {/* Teks kanan */}
            <motion.div
                className="ab2-text"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
                <div className="ab2-eyebrow">
                    <span>Tentang Nusa Charta</span>
                </div>
                <p className="ab2-mission">
                    NCC hadir untuk menjembatani hasil
                    penelitian dengan praktik pendidikan untuk
                    mendukung pengambilan keputusan
                    yang tepat berdasarkan data dan bukti ilmiah.
                </p>
                <Link to="/tentang-kami" className="hp2-text-link">
                    Selengkapnya tentang NCC
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M3 13L13 3M13 3H5M13 3V11"
                            stroke="currentColor" strokeWidth="1.4"
                            strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </Link>
            </motion.div>
        </div>

        {/* STAT CARDS */}
        <div className="ab2-stats">
            {[
                {
                    icon: (
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                        </svg>
                    ),
                    value: '2025',
                    label: 'Berdiri',
                },
                {
                    icon: (
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                            <circle cx="9" cy="7" r="4"/>
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                        </svg>
                    ),
                    value: 'Independen',
                    label: 'Status',
                },
                {
                    icon: (
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="20" x2="18" y2="10"/>
                            <line x1="12" y1="20" x2="12" y2="4"/>
                            <line x1="6" y1="20" x2="6" y2="14"/>
                        </svg>
                    ),
                    value: 'Berbasis Data',
                    label: 'Pendekatan',
                },
                {
                    icon: (
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                        </svg>
                    ),
                    value: 'Untuk Pendidikan',
                    label: 'Fokus',
                },
            ].map((stat, i) => (
                <motion.div
                    key={i}
                    className="ab2-stat-card"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                    <span className="ab2-stat-card__icon">{stat.icon}</span>
                    <span className="ab2-stat-card__label">{stat.label}</span>
                    <span className="ab2-stat-card__value">{stat.value}</span>
                </motion.div>
            ))}
        </div>
    </div>
</section>

            {/* ── PROGRAMS ── */}
            <section className="hp2-programs">
                <div className="hp2-container">
                    <div className="hp2-programs__header">
                        <motion.h2
                            className="hp2-section-heading"
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-80px' }}
                            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                        >
                            Program<br />
                            <em>Unggulan</em>
                        </motion.h2>
                        <motion.p
                            className="hp2-programs__sub"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            Lima bidang layanan yang dirancang untuk mendukung
                            peningkatan kompetensi individu dan kapasitas institusi.
                        </motion.p>
                    </div>

                    <div className="hp2-program-list">
                        {PROGRAMS.map((item, i) => (
                            <ProgramRow key={item.number} item={item} index={i} />
                        ))}
                    </div>

                    <motion.div
                        className="hp2-programs__footer"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        <Link to="/program" className="hp2-text-link hp2-text-link--light">
                            Lihat semua program
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M3 13L13 3M13 3H5M13 3V11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="hp2-cta">
                <div className="hp2-container">
                    <motion.div
                        className="hp2-cta__inner"
                        initial={{ opacity: 0, y: 32 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <h2 className="hp2-cta__heading">
                            Siap berkolaborasi<br />
                            untuk pendidikan<br />
                            <em>yang lebih baik?</em>
                        </h2>
                        <div className="hp2-cta__actions">
                            <Link to="/kontak" className="hp2-btn hp2-btn--gold">
                                Hubungi Kami
                            </Link>
                            <Link to="/program" className="hp2-cta__link">
                                Lihat Berita & Kegiatan →
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </div>
    )
}
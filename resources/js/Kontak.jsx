import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

function Reveal({ children, delay = 0, className = '' }) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    )
}

const CONTACT_ITEMS = [
    {
        label: 'Alamat',
        icon: (
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7z" />
                <circle cx="12" cy="9" r="2.5" />
            </svg>
        ),
        lines: [
            'Perumnas Antang Blok 1 No. 75',
            'Makassar, Sulawesi Selatan',
            'Indonesia',
        ],
    },
    {
        label: 'Email',
        icon: (
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2 7l10 7 10-7" />
            </svg>
        ),
        lines: ['nusacharta@gmail.com'],
        link: 'mailto:nusacharta@gmail.com',
    },
    {
        label: 'Telepon',
        icon: (
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.6 2.4A1.5 1.5 0 005.1 3.6L4.05 7.35a1.5 1.5 0 00.42 1.47l2.7 2.7a12.045 12.045 0 005.31 5.31l2.7 2.7a1.5 1.5 0 001.47.42l3.75-1.05a1.5 1.5 0 001.2-1.5v-2.7a1.5 1.5 0 00-1.5-1.5h-1.5" />
            </svg>
        ),
        lines: ['+62 813-5542-5094'],
        link: 'tel:+6281355425094',
    },
    {
        label: 'WhatsApp',
        icon: (
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 9.5s.5-1 1.5-1 1.5 1 1.5 1l-1 2s1 2 3 3l2-1s1 .5 1 1.5-1 1.5-1 1.5c-5 1-9-7-7-8z" />
            </svg>
        ),
        lines: ['+62 813-5567-8995', '+62 852-5566-8154'],
    },
]

export default function Kontak() {
    useEffect(() => {
        document.title = 'Hubungi Kami | Nusa Charta Center'
    }, [])

    return (
        <div className="ncc-page">
            <Navbar />

            {/* HERO */}
            <section className="ncc-page-hero">
                <div className="ncc-container ncc-page-hero__inner">
                    <Reveal>
                        <p className="ncc-eyebrow ncc-eyebrow--light">
                            Hubungi Kami
                        </p>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <h1 className="ncc-heading-xl ncc-heading-xl--light">
                            Terbuka untuk<br /><em>Kolaborasi.</em>
                        </h1>
                    </Reveal>
                    <Reveal delay={0.2}>
                        <p className="ncc-body ncc-body--light ncc-hero-desc">
                            Nusa Charta Center terbuka untuk komunikasi, konsultasi,
                            dan kerja sama dengan individu maupun institusi yang memiliki
                            kepedulian terhadap pengembangan mutu pendidikan.
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* INFO KONTAK */}
            <section className="ncc-section ncc-bg-paper">
                <div className="ncc-container">
                    <Reveal>
                        <p className="ncc-eyebrow">Informasi Kontak</p>
                        <h2 className="ncc-heading-lg">
                            Temukan kami<br /><em>di sini.</em>
                        </h2>
                        <p className="ncc-body ktk-intro">
                            Silakan menghubungi kami untuk memperoleh informasi mengenai program
                            pelatihan, penelitian, asesmen, konsultasi akademik, dan peluang
                            kolaborasi.
                        </p>
                    </Reveal>

                    <div className="ktk-grid">
                        {CONTACT_ITEMS.map((item, i) => (
                            <Reveal key={item.label} delay={i * 0.08}>
                                <div className="ktk-card">
                                    <div className="ktk-card__header">
                                        <span className="ktk-card__icon">{item.icon}</span>
                                        <span className="ktk-card__label">{item.label}</span>
                                    </div>
                                    <div className="ktk-card__lines">
                                        {item.lines.map((line, j) =>
                                            item.link && j === 0 ? (
                                                <a
                                                    key={j}
                                                    href={item.link}
                                                    className="ktk-card__value ktk-card__value--link"
                                                >
                                                    {line}
                                                </a>
                                            ) : (
                                                <p key={j} className="ktk-card__value">
                                                    {line}
                                                </p>
                                            )
                                        )}
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* CLOSING */}
            <section className="ncc-section ncc-bg-dark">
                <div className="ncc-container">
                    <Reveal>
                        <p className="ncc-eyebrow ncc-eyebrow--light">
                            Nusa Charta Center
                        </p>
                        <h2 className="ncc-heading-lg ncc-heading-lg--light ktk-closing-heading">
                            Bersama membangun ekosistem
                            <br /><em>pendidikan yang lebih baik.</em>
                        </h2>
                    </Reveal>
                </div>
            </section>

            <Footer />
        </div>
    )
}
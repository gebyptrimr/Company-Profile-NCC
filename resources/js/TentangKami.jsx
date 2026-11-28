import { useRef } from 'react'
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

const STATS = [
    { value: '2025',     label: 'Tahun Berdiri' },
    { value: '5',        label: 'Bidang Layanan' },
    { value: 'Nasional', label: 'Jangkauan' },
    { value: 'AHU',      label: 'Kemenkumham' },
]

const MISI = [
    'Menyelenggarakan pelatihan berbasis teknologi dan pedagogi inovatif untuk meningkatkan kompetensi tenaga pendidik, akademisi, dan profesional pendidikan.',
    'Melaksanakan penelitian dalam bidang pendidikan, asesmen, dan kebijakan akademik yang berbasis bukti untuk meningkatkan efektivitas pembelajaran.',
    'Mengembangkan sistem asesmen dan evaluasi berbasis data guna mendukung perbaikan dan peningkatan mutu pendidikan secara berkelanjutan.',
    'Menyediakan layanan konsultasi akademik dan pendampingan bagi institusi pendidikan dalam pengembangan kurikulum, metode pembelajaran, serta evaluasi.',
    'Membangun kolaborasi strategis dengan institusi pendidikan, pemerintah, industri, dan organisasi internasional dalam inovasi pendidikan berbasis riset.',
]

const NILAI = [
    { judul: 'Integritas',     deskripsi: 'Menjunjung tinggi kejujuran, etika profesional, transparansi, dan akuntabilitas dalam pelaksanaan setiap kegiatan.' },
    { judul: 'Inovasi',        deskripsi: 'Mendorong pengembangan gagasan, pendekatan, metode, dan teknologi baru untuk meningkatkan kualitas pendidikan.' },
    { judul: 'Berbasis Bukti', deskripsi: 'Mengutamakan data, hasil penelitian, dan kajian ilmiah yang dapat dipertanggungjawabkan dalam perencanaan dan evaluasi program.' },
    { judul: 'Kolaborasi',     deskripsi: 'Membangun kemitraan yang terbuka, saling menghargai, dan memberikan manfaat bersama bagi pengembangan pendidikan.' },
    { judul: 'Inklusivitas',   deskripsi: 'Menghargai keberagaman serta mendorong kesempatan yang setara dalam pengembangan kompetensi dan akses layanan pendidikan.' },
    { judul: 'Keberlanjutan',  deskripsi: 'Mengembangkan program yang memberikan manfaat jangka panjang dan mendukung perbaikan mutu pendidikan secara berkesinambungan.' },
]

const FILOSOFI_WARNA = [
    { warna: '#8d2028', label: 'Merah Maroon', makna: 'Identitas Indonesia, semangat kebangsaan' },
    { warna: '#b99a43', label: 'Emas',         makna: 'Kekayaan intelektual, keunggulan, kearifan lokal' },
    { warna: '#faf8f2', label: 'Putih Krem',   makna: 'Kejernihan, integritas, ruang untuk bertumbuh' },
]

export default function TentangKami() {
    return (
        <div className="ncc-page">
            <Navbar />

            {/* HERO */}
            <section className="ncc-page-hero">
                <div className="ncc-container ncc-page-hero__inner">
                    <Reveal>
                        <p className="ncc-eyebrow ncc-eyebrow--light">
                            Mengenal Nusa Charta Center
                        </p>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <h1 className="ncc-heading-xl ncc-heading-xl--light">
                            Tentang<br /><em>Nusa Charta.</em>
                        </h1>
                    </Reveal>
                    <Reveal delay={0.2}>
                        <p className="ncc-body ncc-body--light ncc-hero-desc">
                            Lembaga independen yang bergerak dalam pendidikan, pelatihan,
                            penelitian, asesmen, dan konsultasi akademik untuk transformasi
                            mutu pendidikan Indonesia.
                        </p>
                    </Reveal>
                    <Reveal delay={0.3}>
                        <div className="ncc-stat-grid">
                            {STATS.map(s => (
                                <div className="ncc-stat-grid__item" key={s.label}>
                                    <span className="ncc-stat-grid__value">{s.value}</span>
                                    <span className="ncc-stat-grid__label">{s.label}</span>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* PROFIL */}
            <section className="ncc-section ncc-bg-paper">
                <div className="ncc-container">
                    <div className="ta-split">
                        <Reveal className="ta-split__left">
                            <p className="ncc-eyebrow">Profil Lembaga</p>
                            <h2 className="ncc-heading-lg">
                                Siapa kami<br /><em>sebenarnya.</em>
                            </h2>
                        </Reveal>
                        <Reveal delay={0.12} className="ta-split__right">
                            <div className="ta-prose">
                                <p>
                                    Nusa Charta Center (NCC) merupakan lembaga yang bergerak dalam
                                    bidang pendidikan, pelatihan, penelitian, asesmen, dan konsultasi
                                    akademik. NCC berorientasi pada peningkatan mutu pendidikan melalui
                                    pengembangan kompetensi sumber daya manusia, penerapan inovasi
                                    pedagogi, pemanfaatan teknologi pendidikan, dan pengambilan
                                    keputusan berbasis data.
                                </p>
                                <p>
                                    NCC berkomitmen membangun jejaring kolaborasi dengan berbagai pihak
                                    untuk mendorong terciptanya ekosistem pendidikan yang inovatif,
                                    inklusif, adaptif, dan berorientasi pada peningkatan kualitas
                                    secara berkelanjutan.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* SEJARAH */}
            <section className="ncc-section ncc-bg-cream">
                <div className="ncc-container">
                    <Reveal>
                        <p className="ncc-eyebrow">Sejarah & Dasar Hukum</p>
                        <h2 className="ncc-heading-lg">
                            Asal mula<em> NCC.</em>
                        </h2>
                    </Reveal>
                    <div className="ta-legal-grid">
                        <Reveal delay={0.1}>
                            <div className="ta-legal-card">
                                <p className="ncc-body">
                                    Nusa Charta Center didirikan sebagai respons atas kebutuhan akan
                                    transformasi pendidikan yang inovatif dan berbasis data di Indonesia.
                                    Lembaga ini lahir dari semangat kolaborasi berbagai praktisi
                                    pendidikan, peneliti, dan profesional yang memiliki visi bersama
                                    dalam meningkatkan mutu dan efektivitas pembelajaran.
                                </p>
                            </div>
                        </Reveal>
                        <Reveal delay={0.15}>
                            <div className="ta-legal-card ta-legal-card--accent">
                                <p className="ncc-eyebrow ta-legal-eyebrow">Legalitas</p>
                                <div className="ta-legal-facts">
                                    <div className="ta-legal-fact">
                                        <span className="ta-legal-fact__label">Akta Pendirian</span>
                                        <span className="ta-legal-fact__value">
                                            Nomor 96, tertanggal 20 Maret 2025 — Notaris Andi Kisnah
                                            Bintang, S.H., M.Kn.
                                        </span>
                                    </div>
                                    <div className="ta-legal-fact">
                                        <span className="ta-legal-fact__label">Pengesahan</span>
                                        <span className="ta-legal-fact__value">
                                            Kementerian Hukum dan HAM RI — No. AHU-0009185.AH.01.12
                                            Tahun 2025, 24 Maret 2025.
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* VISI MISI */}
            <section className="ncc-section ncc-bg-dark">
                <div className="ncc-container">
                    <Reveal>
                        <p className="ncc-eyebrow ncc-eyebrow--light">Visi & Misi</p>
                    </Reveal>
                    <div className="ta-visi-grid">
                        <Reveal delay={0.1}>
                            <div className="ta-visi-box">
                                <p className="ncc-eyebrow ta-visi-eyebrow">Visi</p>
                                <p className="ta-visi-text">
                                    Menjadi pusat unggulan dalam pelatihan, penelitian, dan asesmen
                                    berbasis inovasi serta data-driven untuk transformasi dan
                                    peningkatan mutu pendidikan di Indonesia.
                                </p>
                            </div>
                        </Reveal>
                        <Reveal delay={0.15}>
                            <p className="ncc-eyebrow ta-visi-eyebrow">Misi</p>
                            <div className="ta-misi-list">
                                {MISI.map((item, i) => (
                                    <div className="ta-misi-item" key={i}>
                                        <span className="ta-misi-item__num">
                                            {String(i + 1).padStart(2, '0')}
                                        </span>
                                        <p className="ta-misi-item__text">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* NILAI */}
            <section className="ncc-section ncc-bg-paper">
                <div className="ncc-container">
                    <Reveal>
                        <p className="ncc-eyebrow">Nilai & Prinsip Kerja</p>
                        <h2 className="ncc-heading-lg">
                            Yang kami<em> pegang.</em>
                        </h2>
                    </Reveal>
                    <div className="ta-nilai-grid">
                        {NILAI.map((item, i) => (
                            <Reveal key={item.judul} delay={i * 0.06}>
                                <motion.div
                                    className="ta-nilai-card"
                                    whileHover={{ y: -4 }}
                                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                >
                                    <span className="ta-nilai-card__num">
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                    <h3 className="ta-nilai-card__title">{item.judul}</h3>
                                    <p className="ta-nilai-card__desc">{item.deskripsi}</p>
                                </motion.div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* FILOSOFI LOGO */}
            <section className="ncc-section ncc-bg-cream">
                <div className="ncc-container">
                    <div className="ta-split">
                        <Reveal className="ta-split__left">
                            <p className="ncc-eyebrow">Filosofi Logo</p>
                            <h2 className="ncc-heading-lg">
                                Makna di balik<em> simbol.</em>
                            </h2>
                            <div className="ta-prose ta-prose--spaced">
                                <p>
                                    Logo Nusa Charta Center merepresentasikan identitas lembaga yang
                                    berakar pada nilai-nilai Nusantara, kekayaan intelektual, dan
                                    kearifan lokal, serta semangat untuk terus berkembang dan berinovasi.
                                </p>
                                <p>
                                    Simbol utama logo merupakan perpaduan stilisasi huruf N dan C
                                    sebagai inisial dari Nusa Charta. Bentuknya mengadopsi gaya batik
                                    yang merepresentasikan identitas budaya Nusantara — susunan simbol
                                    yang menyerupai bunga sedang mekar melambangkan pertumbuhan dan
                                    hasil dari suatu proses yang berkelanjutan.
                                </p>
                            </div>
                            <div className="ta-palette">
                                {FILOSOFI_WARNA.map(w => (
                                    <div className="ta-palette__item" key={w.label}>
                                        <span
                                            className="ta-palette__swatch"
                                            style={{ background: w.warna }}
                                        />
                                        <div>
                                            <span className="ta-palette__label">{w.label}</span>
                                            <span className="ta-palette__makna">{w.makna}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Reveal>
                        <Reveal delay={0.15} className="ta-split__right">
                            <div className="ta-logo-display">
                                <img src="/image/logo-vertical-1.png" alt="Logo Nusa Charta Center" />
                            </div>
                        </Reveal>
                    </div>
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
                                        Bergabung bersama kami
                                    </p>
                                    <h2 className="ncc-heading-lg ncc-heading-lg--light ncc-cta-heading">
                                        Siap berkolaborasi<br /><em>bersama NCC?</em>
                                    </h2>
                                </div>
                                <div className="ncc-cta-block__actions">
                                    <Link to="/#kontak" className="hp2-btn hp2-btn--light">
                                        Hubungi Kami
                                    </Link>
                                    <Link to="/program" className="hp2-btn hp2-btn--outline">
                                        Lihat Program
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                            <path d="M3 13L13 3M13 3H5M13 3V11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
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
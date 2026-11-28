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

const PROGRAMS = [
    {
        no: '01',
        judul: 'Pelatihan & Workshop',
        ringkasan: 'Meningkatkan kompetensi guru, dosen, tenaga kependidikan, akademisi, dan profesional pendidikan melalui program pelatihan yang inovatif.',
        konten: [
            'Nusa Charta Center menyelenggarakan program pelatihan dan workshop untuk meningkatkan kompetensi guru, dosen, tenaga kependidikan, akademisi, dan profesional pendidikan. Kegiatan dirancang dengan mengintegrasikan teori, praktik, teknologi, serta pendekatan pedagogi inovatif agar peserta dapat mengembangkan pengetahuan dan keterampilan yang relevan.',
            'Ruang lingkup pelatihan mencakup pengembangan strategi pembelajaran, pemanfaatan teknologi digital, kecerdasan buatan dalam pendidikan, pengembangan media pembelajaran, metodologi penelitian, dan peningkatan kompetensi profesional. Program dapat dilaksanakan secara tatap muka, daring, maupun blended learning.',
        ],
        tags: ['Tatap Muka', 'Daring', 'Blended Learning'],
    },
    {
        no: '02',
        judul: 'Penelitian & Publikasi',
        ringkasan: 'Mendukung pengembangan penelitian pendidikan berbasis bukti ilmiah dan memperkuat budaya riset melalui publikasi dan diseminasi hasil kajian.',
        konten: [
            'Nusa Charta Center mendukung pengembangan penelitian pendidikan yang berlandaskan bukti ilmiah untuk menghasilkan pengetahuan, rekomendasi, dan solusi terhadap berbagai persoalan pendidikan. Kegiatan penelitian diarahkan pada inovasi pembelajaran, teknologi pendidikan, asesmen, evaluasi, dan kebijakan pendidikan.',
            'NCC menyediakan ruang pengembangan publikasi dan diseminasi hasil kajian ilmiah melalui seminar, diskusi ilmiah, dan kolaborasi penelitian. Layanan ini bertujuan memperkuat budaya riset dan mendorong pemanfaatan hasil penelitian dalam pengambilan keputusan pendidikan.',
        ],
        tags: ['Penelitian', 'Publikasi', 'Seminar', 'Kolaborasi'],
    },
    {
        no: '03',
        judul: 'Asesmen & Evaluasi',
        ringkasan: 'Menyediakan layanan pengembangan asesmen dan evaluasi untuk mendukung pengukuran kompetensi dan peningkatan mutu pendidikan.',
        konten: [
            'Nusa Charta Center menyediakan layanan pengembangan asesmen dan evaluasi untuk mendukung pengukuran kompetensi, penilaian efektivitas program, serta peningkatan mutu pendidikan. Pendekatan yang digunakan menekankan pengembangan instrumen yang sesuai dengan tujuan pengukuran dan analisis hasil yang dapat dipertanggungjawabkan.',
            'Layanan mencakup pengembangan instrumen asesmen, evaluasi pembelajaran, evaluasi program pelatihan, analisis kebutuhan, serta pengolahan dan interpretasi data pendidikan. Hasil asesmen diharapkan menjadi dasar penyusunan rekomendasi dan perbaikan program secara berkelanjutan.',
        ],
        tags: ['Instrumen', 'Evaluasi Program', 'Analisis Data'],
    },
    {
        no: '04',
        judul: 'Konsultasi & Pendampingan',
        ringkasan: 'Membantu institusi pendidikan mengidentifikasi kebutuhan, merumuskan strategi, dan melaksanakan perbaikan mutu pendidikan secara sistematis.',
        konten: [
            'Nusa Charta Center menyediakan layanan konsultasi dan pendampingan akademik bagi sekolah, perguruan tinggi, lembaga pelatihan, dan institusi pendidikan lainnya. Layanan ini ditujukan untuk membantu institusi mengidentifikasi kebutuhan dan merumuskan strategi pengembangan secara sistematis.',
            'Pendampingan mencakup pengembangan kurikulum, perencanaan pembelajaran, penyusunan instrumen evaluasi, pengembangan program pelatihan, penelitian pendidikan, dan penguatan sistem penjaminan mutu. Pelaksanaannya disesuaikan dengan karakteristik dan tujuan masing-masing institusi.',
        ],
        tags: ['Kurikulum', 'Penjaminan Mutu', 'Pendampingan'],
    },
    {
        no: '05',
        judul: 'Inovasi Kurikulum & Teknologi Pembelajaran',
        ringkasan: 'Mendorong pengembangan kurikulum dan teknologi pembelajaran yang relevan dengan transformasi pendidikan digital dan kebutuhan peserta didik.',
        konten: [
            'Nusa Charta Center mendorong pengembangan kurikulum dan teknologi pembelajaran yang relevan dengan perkembangan ilmu pengetahuan dan transformasi pendidikan digital. Layanan ini berfokus pada integrasi pedagogi inovatif dan teknologi untuk menciptakan pengalaman belajar yang efektif, fleksibel, dan inklusif.',
            'Ruang lingkup meliputi desain kurikulum, pembelajaran berbasis kompetensi, pengembangan Learning Management System, pembelajaran daring dan blended learning, pemanfaatan kecerdasan buatan, serta pengembangan media pembelajaran interaktif. NCC membantu institusi mengadopsi inovasi pembelajaran secara terencana dan berkelanjutan.',
        ],
        tags: ['LMS', 'AI dalam Pendidikan', 'Media Interaktif', 'Blended Learning'],
    },
]

export default function Program() {
    return (
        <div className="ncc-page">
            <Navbar />

            {/* HERO */}
            <section className="ncc-page-hero">
                <div className="ncc-container ncc-page-hero__inner">
                    <Reveal>
                        <p className="ncc-eyebrow ncc-eyebrow--light">
                            Program & Layanan Nusa Charta Center
                        </p>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <h1 className="ncc-heading-xl ncc-heading-xl--light">
                            Program<br /><em>Layanan.</em>
                        </h1>
                    </Reveal>
                    <Reveal delay={0.2}>
                        <p className="ncc-body ncc-body--light ncc-hero-desc">
                            Program dan layanan Nusa Charta Center dirancang untuk mendukung
                            peningkatan kompetensi, pengembangan pengetahuan, dan penguatan
                            mutu pendidikan melalui pendekatan inovatif serta berbasis bukti.
                        </p>
                    </Reveal>
                    <Reveal delay={0.3}>
                        <div className="ncc-stat-grid">
                            {[
                                { value: '05',     label: 'Bidang Program' },
                                { value: 'Riset',  label: 'Pengembangan Pengetahuan' },
                                { value: 'Data',   label: 'Pendekatan Berbasis Bukti' },
                                { value: 'Inovasi', label: 'Transformasi Pendidikan' },
                            ].map(s => (
                                <div className="ncc-stat-grid__item" key={s.label}>
                                    <span className="ncc-stat-grid__value">{s.value}</span>
                                    <span className="ncc-stat-grid__label">{s.label}</span>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* DAFTAR PROGRAM */}
            {PROGRAMS.map((program, i) => (
                <section
                    key={program.no}
                    id={`program-${program.no}`}
                    className={`prog-section ncc-section ${i % 2 !== 0 ? 'ncc-bg-cream' : 'ncc-bg-paper'}`}
                >
                    <div className="ncc-container">
                        <div className="prog-grid">
                            <Reveal className="prog-info">
                                <div className="prog-num-wrap">
                                    <span className="prog-num">{program.no}</span>
                                    <span className="prog-num-line" />
                                </div>
                                <p className="ncc-eyebrow">Program</p>
                                <h2 className="ncc-heading-lg prog-title">
                                    {program.judul}
                                </h2>
                                <p className="ncc-body prog-summary">
                                    {program.ringkasan}
                                </p>
                                <div className="prog-tags">
                                    {program.tags.map(tag => (
                                        <span key={tag} className="prog-tag">{tag}</span>
                                    ))}
                                </div>
                            </Reveal>

                            <Reveal delay={0.15} className="prog-detail">
                                <div className="prog-detail-header">
                                    <span>Ruang Lingkup Layanan</span>
                                    <span>{String(i + 1).padStart(2, '0')} / 05</span>
                                </div>
                                <div className="prog-paragraphs">
                                    {program.konten.map((p, j) => (
                                        <p key={j}>{p}</p>
                                    ))}
                                </div>
                                <Link to="/#kontak" className="prog-cta-link">
                                    Konsultasikan kebutuhan Anda
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path d="M3 13L13 3M13 3H5M13 3V11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Link>
                            </Reveal>
                        </div>
                    </div>
                </section>
            ))}

            {/* CTA */}
            <section className="ncc-section ncc-bg-paper">
                <div className="ncc-container">
                    <Reveal>
                        <div className="ncc-cta-block">
                            <div className="ncc-cta-block__inner">
                                <div>
                                    <p className="ncc-eyebrow ncc-eyebrow--light">
                                        Mulai Berkolaborasi
                                    </p>
                                    <h2 className="ncc-heading-lg ncc-heading-lg--light ncc-cta-heading">
                                        Tertarik dengan<br /><em>program kami?</em>
                                    </h2>
                                    <p className="ncc-body ncc-body--light prog-cta-desc">
                                        Hubungi kami untuk mendiskusikan kebutuhan institusi
                                        Anda dan temukan program yang paling sesuai.
                                    </p>
                                </div>
                                <div className="ncc-cta-block__actions">
                                    <Link to="/#kontak" className="hp2-btn hp2-btn--light">
                                        Hubungi Kami
                                    </Link>
                                    <Link to="/tentang-kami" className="hp2-btn hp2-btn--outline">
                                        Tentang NCC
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
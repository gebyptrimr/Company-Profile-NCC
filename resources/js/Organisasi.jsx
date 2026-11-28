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

const PEMBINA = [
    { nama: 'Prof. Dr. Agustan, S.Pd., M.Pd.', foto: '/image/PEMBINA-1.png' },
    { nama: 'Prof. Dr. Ir. Jasruddin, M.Si.', foto: '/image/PEMBINA-2.png' },
]

const DIREKTUR = {
    nama: 'Prof. Dr. Ir. Ridwan Daud Mahande, S.Pd., M.Pd., IPM.',
    foto: '/image/DIREKTUR.png',
    jabatan: 'Ketua / Direktur',
    deskripsi: 'Bertanggung jawab memimpin pengelolaan dan pengembangan Nusa Charta Center, merencanakan program strategis, mengoordinasikan pelaksanaan kegiatan, serta membangun kemitraan dengan berbagai institusi.',
}

const SEKRETARIAT = [
    {
        nama: 'A. Ulfiana Fitri, S.KM., M.Kes.',
        foto: '/image/SEKRETARIS.png',
        jabatan: 'Sekretaris',
        deskripsi: 'Bertanggung jawab mendukung administrasi, pengelolaan dokumen, surat-menyurat, koordinasi kegiatan, dan penyusunan laporan kelembagaan.',
    },
    {
        nama: 'Surya Sulistiawati, S.Psi., M.Psi.',
        foto: '/image/BENDAHARA.png',
        jabatan: 'Bendahara',
        deskripsi: 'Bertanggung jawab dalam pengelolaan administrasi keuangan, pencatatan penerimaan dan pengeluaran, penyusunan laporan keuangan, serta mendukung penggunaan sumber daya lembaga secara akuntabel.',
    },
]

const PENGAWAS = [
    {
        nama: 'Dra. Soepri Eni Soedarman',
        foto: '/image/PENGAWAS.png',
        jabatan: 'Dewan Pengawas',
        deskripsi: 'Menjalankan fungsi pengawasan terhadap pengelolaan dan pelaksanaan kegiatan lembaga sesuai ketentuan organisasi untuk mendukung kepatuhan, akuntabilitas, dan tata kelola yang baik.',
    },
]

const STATS = [
    { value: '2',       label: 'Dewan Pembina' },
    { value: '1',       label: 'Direktur' },
    { value: '2',       label: 'Sekretariat' },
    { value: '1',       label: 'Dewan Pengawas' },
]

export default function Organisasi() {
    return (
        <div className="ncc-page">
            <Navbar />

            {/* HERO */}
            <section className="ncc-page-hero">
                <div className="ncc-container ncc-page-hero__inner">
                    <Reveal>
                        <p className="ncc-eyebrow ncc-eyebrow--light">
                            Tata Kelola Lembaga
                        </p>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <h1 className="ncc-heading-xl ncc-heading-xl--light">
                            Struktur<br /><em>Organisasi.</em>
                        </h1>
                    </Reveal>
                    <Reveal delay={0.2}>
                        <p className="ncc-body ncc-body--light ncc-hero-desc">
                            Struktur organisasi NCC disusun untuk mendukung tata kelola
                            lembaga yang profesional, transparan, dan akuntabel melalui
                            koordinasi yang efektif di setiap unsur kepengurusan.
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

            {/* DEWAN PEMBINA */}
            
{/* DEWAN PEMBINA */}
<section className="ncc-section ncc-bg-paper org-pembina-section">
    <div className="ncc-container">

        <Reveal>
            <p className="ncc-eyebrow">Dewan Pembina</p>

            <h2 className="ncc-heading-lg org-pembina-heading">
                Dewan Pembina
            </h2>

            <p className="ncc-body org-section-desc org-pembina-desc">
                Dewan Pembina berperan memberikan arahan dan pertimbangan
                strategis bagi pengembangan Nusa Charta Center serta
                mendukung keberlanjutan visi, misi, dan tata kelola lembaga.
            </p>
        </Reveal>

        <div className="org-pembina-grid">
            {PEMBINA.map((item, i) => (
                <Reveal key={item.nama} delay={i * 0.1}>
                    <motion.article
                        className="org-pembina-card"
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="org-avatar org-avatar--lg">
                            <img
                                src={item.foto}
                                alt={`Foto ${item.nama}`}
                                loading="lazy"
                            />
                        </div>

                        <div className="org-card-info">
                            <h3 className="org-card-name">
                                {item.nama}
                            </h3>

                            <span className="org-pembina-role">
                                Dewan Pembina
                            </span>

                            <div className="org-pembina-rule" />
                        </div>
                    </motion.article>
                </Reveal>
            ))}
        </div>

    </div>
</section>


            {/* DIREKTUR */}
          
{/* DIREKTUR */}
<section className="ncc-section ncc-bg-cream org-direktur-section">
    <div className="ncc-container">



        {/* Director Profile */}
        <Reveal delay={0.1}>
            <motion.article
                className="org-direktur-card"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7 }}
            >

                {/* LEFT: Portrait */}
                <div className="org-direktur-visual">

                    <div className="org-direktur-portrait">
                        <img
                            src={DIREKTUR.foto}
                            alt={`Foto ${DIREKTUR.nama}`}
                            className="org-direktur-img"
                            loading="lazy"
                        />
                    </div>

                </div>

                {/* RIGHT: Profile Information */}
                <div className="org-direktur-info">

                    <div className="org-direktur-header">
                        <span className="org-card-role">
                            {DIREKTUR.jabatan}
                        </span>

                    </div>

                    <h3 className="org-card-name">
                        {DIREKTUR.nama}
                    </h3>

                    <div className="org-direktur-rule" />

                    <p className="org-card-desc">
                        {DIREKTUR.deskripsi}
                    </p>

                    <div className="org-direktur-footer">
                        <span className="org-direktur-footer-label">
                            NUSA CHARTA CENTER
                        </span>
                    </div>

                </div>

            </motion.article>
        </Reveal>

    </div>
</section>


            
{/* SEKRETARIAT */}
<section className="ncc-section ncc-bg-paper org-sekretariat-section">
    <div className="ncc-container">

        {/* Section Heading */}
        <Reveal>
            <p className="ncc-eyebrow">
                Sekretariat
            </p>

            <h2 className="ncc-heading-lg">
                Menjaga roda<br />
                <em>kelembagaan.</em>
            </h2>

            <p className="ncc-body org-sekretariat-intro">
                Unsur sekretariat mendukung keberlangsungan
                operasional lembaga melalui pengelolaan
                administrasi, koordinasi, serta pengelolaan
                keuangan yang bertanggung jawab.
            </p>
        </Reveal>

        {/* Secretariat Members */}
        <div className="org-sekretariat-grid">
            {SEKRETARIAT.map((item, i) => (
                <Reveal key={item.nama} delay={i * 0.12}>
                    <motion.article
                        className="org-sekretariat-card"
                        whileHover={{ y: -5 }}
                        transition={{ duration: 0.3 }}
                    >

                        {/* Card Header */}
                        <div className="org-sekretariat-card-header">

                            <span className="org-sekretariat-label">
                                NUSA CHARTA CENTER
                            </span>
                        </div>

                        {/* Member Profile */}
                        <div className="org-sekretariat-profile">

                            <div className="org-sekretariat-photo">
                                <img
                                    src={item.foto}
                                    alt={`Foto ${item.nama}`}
                                    loading="lazy"
                                />
                            </div>

                            <div className="org-sekretariat-identity">
                                <span className="org-sekretariat-role">
                                    {item.jabatan}
                                </span>

                                <h3 className="org-sekretariat-name">
                                    {item.nama}
                                </h3>
                            </div>

                        </div>

                        {/* Divider */}
                        <div className="org-sekretariat-divider" />

                        {/* Responsibilities */}
                        <div className="org-sekretariat-description">
                            <span className="org-sekretariat-description-label">
                                Tanggung Jawab
                            </span>

                            <p>
                                {item.deskripsi}
                            </p>
                        </div>


                    </motion.article>
                </Reveal>
            ))}
        </div>

    </div>
</section>


           
{/* DEWAN PENGAWAS */}
<section className="ncc-section ncc-bg-paper org-pengawas-section">
    <div className="ncc-container">

        {/* Section Heading */}
        <Reveal>
            <p className="ncc-eyebrow">
                Dewan Pengawas
            </p>

            <h2 className="ncc-heading-lg org-pengawas-heading">
                Pengawasan untuk<br />
                <em>tata kelola terpercaya.</em>
            </h2>

            <p className="ncc-body org-pengawas-intro">
                Dewan Pengawas menjalankan fungsi pengawasan
                terhadap pengelolaan dan pelaksanaan kegiatan
                lembaga untuk memastikan transparansi,
                kepatuhan, dan tata kelola organisasi
                yang bertanggung jawab.
            </p>
        </Reveal>

        {/* Supervisor Profile */}
        <div className="org-pengawas-list">
            {PENGAWAS.map((item, i) => (
                <Reveal key={item.nama} delay={i * 0.12}>
                    <motion.article
                        className="org-pengawas-card"
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.3 }}
                    >

                        {/* LEFT: Portrait */}
                        <div className="org-pengawas-visual">

                            <div className="org-pengawas-portrait">
                                <img
                                    src={item.foto}
                                    alt={`Foto ${item.nama}`}
                                    className="org-pengawas-img"
                                    loading="lazy"
                                />
                            </div>



                        </div>

                        {/* RIGHT: Information */}
                        <div className="org-pengawas-info">

                            <div className="org-pengawas-header">
                                <span className="org-pengawas-role">
                                    {item.jabatan}
                                </span>

                            </div>

                            <h3 className="org-pengawas-name">
                                {item.nama}
                            </h3>

                            <div className="org-pengawas-rule" />

                            <span className="org-pengawas-description-label">
                                Fungsi dan Tanggung Jawab
                            </span>

                            <p className="org-pengawas-description">
                                {item.deskripsi}
                            </p>

                            <div className="org-pengawas-footer">
                                <span>
                                    NUSA CHARTA CENTER
                                </span>

                            </div>

                        </div>

                    </motion.article>
                </Reveal>
            ))}
        </div>

    </div>
</section>


           
{/* CTA */}
<section className="ncc-section ncc-bg-paper org-cta-section">
    <div className="ncc-container">

        <Reveal>
            <div className="org-cta-card">

                {/* Decorative element */}
                <div className="org-cta-accent" />

                {/* Main content */}
                <div className="org-cta-content">

                    <div className="org-cta-label">
                        <span className="org-cta-label-line" />
                        INFORMASI KELEMBAGAAN
                    </div>

                    <h2 className="org-cta-title">
                        Kenali lebih jauh<br />
                        <em>Nusa Charta Center.</em>
                    </h2>

                    <p className="org-cta-description">
                        Temukan informasi mengenai profil lembaga,
                        program kerja, serta berbagai kegiatan
                        Nusa Charta Center melalui halaman resmi kami.
                    </p>

                </div>

                {/* Action buttons */}
                <div className="org-cta-actions">

                    <Link
                        to="/tentang-kami"
                        className="org-cta-btn org-cta-btn--primary"
                    >
                        Profil Lembaga
                        <span aria-hidden="true">↗</span>
                    </Link>


<Link
    to="/kontak"
    className="org-cta-btn org-cta-btn--secondary"
>
    <span>Hubungi Kami</span>
    <span className="org-cta-btn-icon">→</span>
</Link>


                </div>

                {/* Footer identity */}
                <div className="org-cta-footer">
                    <span>NUSA CHARTA CENTER</span>
                    <span>INSTITUTIONAL INFORMATION</span>
                </div>

            </div>
        </Reveal>

    </div>
</section>


            <Footer />
        </div>
    )
}
import { Link } from 'react-router-dom'

export default function Footer() {
    return (
        <footer className="ncc-footer">
            <div className="ncc-footer__inner">
                <div className="ncc-footer__brand">
                    <Link to="/" className="ncc-footer__logo">
                        <img
                            src="/image/logo-horizontal.png"
                            alt="Nusa Charta Center"
                        />
                    </Link>
                    <p className="ncc-footer__tagline">
                        Nusantara for Education, Training,<br />
                        Research, and Assessment.
                    </p>
                </div>

                <nav className="ncc-footer__nav" aria-label="Footer navigation">
                    <span className="ncc-footer__nav-label">Halaman</span>
                    <Link to="/tentang-kami" className="ncc-footer__nav-link">Tentang Kami</Link>
                    <Link to="/organisasi" className="ncc-footer__nav-link">Organisasi</Link>
                    <Link to="/program" className="ncc-footer__nav-link">Program</Link>
                    <Link to="/publikasi" className="ncc-footer__nav-link">Publikasi</Link>
                    <Link to="/galeri" className="ncc-footer__nav-link">Galeri</Link>
                </nav>

                <div className="ncc-footer__contact">
                    <span className="ncc-footer__nav-label">Kontak</span>
                    <a href="mailto:nusacharta@gmail.com" className="ncc-footer__nav-link">
                        nusacharta@gmail.com
                    </a>
                    <span className="ncc-footer__nav-link">Makassar, Sulawesi Selatan</span>
                </div>
            </div>

            <div className="ncc-footer__bottom">
                <span>© {new Date().getFullYear()} Nusa Charta Center. All rights reserved.</span>
                <span>Knowledge · Collaboration · Impact</span>
                <Link
                    to="/admin-panel"
                    className="ncc-footer__nav-link"
                    style={{ opacity: 0.35, fontSize: '0.75rem' }}
                >
                    Admin
                </Link>
            </div>
        </footer>
    )
}
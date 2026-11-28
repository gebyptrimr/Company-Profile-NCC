
import './bootstrap'
import '../css/app.css'
import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './Home'
import DetailBerita from './DetailBerita'
import TentangKami from './TentangKami'
import Organisasi from './Organisasi'
import Publikasi from './Publikasi'
import Galeri from './Galeri'
import Program from './Program'
import ScrollToHash from './components/ScrollToHash'
import Preloader from './components/Preloader'
import AdminPanel from './admin/AdminPanel'
import Kontak from './Kontak'

const root = createRoot(document.getElementById('app'))

root.render(
    <BrowserRouter>
        <Preloader />
        <ScrollToHash />

        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/berita/:slug" element={<DetailBerita />} />
            <Route path="/tentang-kami" element={<TentangKami />} />
            <Route path="/organisasi" element={<Organisasi />} />
            <Route path="/publikasi" element={<Publikasi />} />
            <Route path="/galeri" element={<Galeri />} />
            <Route path="/program" element={<Program />} />
            <Route path="/admin-panel" element={<AdminPanel />} />
            <Route path="/admin-panel/*" element={<AdminPanel />} />
            <Route path="/kontak" element={<Kontak />} />
            <Route path="*" element={<Home />} />
        </Routes>
    </BrowserRouter>
)

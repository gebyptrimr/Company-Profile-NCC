const BASE = '/api'

function getToken() {
    return localStorage.getItem('ncc_admin_token')
}

async function request(path, options = {}) {
    const token = getToken()
    const res = await fetch(BASE + path, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...(options.headers || {}),
        },
    })
    if (res.status === 401) {
        localStorage.removeItem('ncc_admin_token')
        localStorage.removeItem('ncc_admin_user')
        window.location.href = '/admin-panel/login'
        return
    }
    return res
}

export const api = {
    login: (data) => request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
    logout: () => request('/admin/auth/logout', { method: 'POST' }),
    me: () => request('/admin/auth/me'),
    stats: () => request('/admin/stats'),

    berita: {
        list: (params = '') => request(`/admin/berita${params}`),
        show: (id) => request(`/admin/berita/${id}`),
        create: (data) => request('/admin/berita', { method: 'POST', body: JSON.stringify(data) }),
        update: (id, data) => request(`/admin/berita/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
        delete: (id) => request(`/admin/berita/${id}`, { method: 'DELETE' }),
    },

    kontak: {
        list: (params = '') => request(`/admin/kontak${params}`),
        markRead: (id) => request(`/admin/kontak/${id}/read`, { method: 'PATCH' }),
    },

    galeri: {
        list: (params = '') => request(`/admin/galeri${params}`),
        create: (formData) => fetch('/api/admin/galeri', {
            method: 'POST',
            headers: { Authorization: `Bearer ${getToken()}` },
            body: formData,
        }),
        update: (id, formData) => fetch('/api/admin/galeri/' + id, {
            method: 'POST',
            headers: { Authorization: `Bearer ${getToken()}` },
            body: formData,
        }),
        delete: (id) => request(`/admin/galeri/${id}`, { method: 'DELETE' }),
        deleteFoto: (id) => request(`/admin/galeri-foto/${id}`, { method: 'DELETE' }),
    },
}
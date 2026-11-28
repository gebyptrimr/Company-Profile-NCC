import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToHash() {
    const { hash, pathname } = useLocation()

    useEffect(() => {
        if (!hash) return

        const tryScroll = (attempts = 0) => {
            const el = document.querySelector(hash)
            if (el) {
                setTimeout(() => {
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }, 100)
            } else if (attempts < 10) {
                setTimeout(() => tryScroll(attempts + 1), 100)
            }
        }

        tryScroll()
    }, [hash, pathname])

    return null
}
import { useEffect, useState } from 'react'

export default function Preloader() {
    const [isVisible, setIsVisible] = useState(true)
    const [isExiting, setIsExiting] = useState(false)

    useEffect(() => {
        const startTime = Date.now()
        let fadeTimer
        let removeTimer

        const finishLoading = () => {
            const elapsed = Date.now() - startTime
            const remaining = Math.max(0, 900 - elapsed)

            fadeTimer = window.setTimeout(() => {
                setIsExiting(true)

                removeTimer = window.setTimeout(() => {
                    setIsVisible(false)
                }, 500)
            }, remaining)
        }

        if (document.readyState === 'complete') {
            finishLoading()
        } else {
            window.addEventListener('load', finishLoading, { once: true })
        }

        return () => {
            window.removeEventListener('load', finishLoading)
            window.clearTimeout(fadeTimer)
            window.clearTimeout(removeTimer)
        }
    }, [])

    if (!isVisible) return null

    return (
        <div
            className={`ncc-preloader ${isExiting ? 'ncc-preloader--exit' : ''}`}
        >
            <img
                src="/image/logo-vertical-1.png"
                alt="Nusa Charta"
                className="ncc-preloader__logo"
            />
        </div>
    )
}

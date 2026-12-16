'use client'

import { useEffect, useState } from 'react'

const id = 'G-2E97PCLQHK'
const key = 'public-analytics-v1'

export default function PublicAnalytics() {
    const [choice, setChoice] = useState<string | null>()
    useEffect(() => {
        if (location.hostname !== 'www.polycognition.online' || ('globalPrivacyControl' in navigator && navigator.globalPrivacyControl)) return
        try { setChoice(localStorage.getItem(key)) } catch { return }
    }, [])
    useEffect(() => {
        if (choice !== 'yes' || location.pathname !== '/') return
        const browser = window as Window & { dataLayer?: IArguments[], 'ga-disable-G-2E97PCLQHK'?: boolean }
        const queue = browser.dataLayer ??= []
        function gtag(..._args: unknown[]) { queue.push(arguments) }
        browser['ga-disable-G-2E97PCLQHK'] = false
        if (!document.getElementById(id)) {
            gtag('js', new Date())
            gtag('config', id, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false })
            const script = document.createElement('script')
            script.async = true
            script.id = id
            script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
            document.head.append(script)
        }
        gtag('event', 'page_view', { send_to: id, page_location: location.origin + '/', page_referrer: '', page_title: 'PolyCognition' })
        return () => { browser['ga-disable-G-2E97PCLQHK'] = true }
    }, [choice])
    function save(value: string) {
        localStorage.setItem(key, value)
        setChoice(value)
    }
    if (choice === undefined) return null
    return <aside aria-label="Analytics preferences" className="fixed bottom-3 left-3 z-[999] max-w-xs rounded-xl bg-zinc-900 p-3 text-sm text-white shadow-lg">
        {choice ? <button onClick={() => setChoice(null)}>Analytics settings</button> : <>
            <p>Allow Google Analytics cookies to count homepage visits?</p>
            <button className="p-2 underline" onClick={() => save('yes')}>Allow</button>
            <button className="p-2 underline" onClick={() => save('no')}>Decline</button>
        </>}
    </aside>
}

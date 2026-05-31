'use client'

import { useEffect, useRef } from 'react'

export default function Hero() {
  const counted = useRef(false)
  const countersRef = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true
          countersRef.current.forEach((el) => {
            if (el) el.style.opacity = '1'
            const text = el?.textContent || ''
            const num = parseInt(text.replace(/[^0-9]/g, ''))
            const suffix = text.replace(/[0-9]/g, '')
            if (!num) return
            let current = 0
            const step = Math.ceil(num / 40)
            const interval = setInterval(() => {
              current += step
              if (current >= num) {
                current = num
                clearInterval(interval)
              }
              if (el) el.textContent = current.toLocaleString() + suffix
            }, 35)
          })
        }
      },
      { threshold: 0.3 }
    )
    const hero = document.getElementById('hero')
    if (hero) observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id) => (e) => {
    e.preventDefault()
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const stats = [
    { target: '3,200+', label: 'Aktiv Üzv' },
    { target: '50+', label: 'Həftəlik Dərs' },
    { target: '15', label: 'Elit Məşqçi' },
    { target: '99%', label: 'Məmnuniyyət' },
  ]

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center relative overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 80% 60% at 20% 80%, rgba(0,212,255,0.15) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 20%, rgba(0,212,255,0.06) 0%, transparent 50%), linear-gradient(135deg, #0a0a0f 0%, #0d0d1a 50%, #0a0a0f 100%)',
      }}
    >
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')] bg-center bg-cover opacity-[0.12] z-0" />
      <div className="container-page relative z-10 text-center w-full">
        <span className="inline-block px-5 py-2 rounded-full bg-titan-cyan-dim border border-titan-cyan/25 text-[0.78rem] font-semibold text-titan-cyan tracking-widest uppercase mb-7 animate-fade-in">
          🔥 3.000+ Üzvə Qoşul
        </span>

        <h1 className="font-oswald text-[clamp(3.2rem,9vw,7rem)] leading-[1.05] uppercase mb-5 animate-fade-in [animation-delay:100ms]">
          Gücünü Aç,<br />
          <span className="text-gradient block">İçindəki Titanı Oyan</span>
        </h1>

        <p className="text-lg text-titan-text-dim max-w-[560px] mx-auto mb-10 animate-fade-in [animation-delay:200ms]">
          Dünya səviyyəli avadanlıqlar, elit məşqçilər və sərhədlərini aşmağa kömək edəcək bir icma. Dəyişimin bu gün başlayır.
        </p>

        <div className="flex gap-4 justify-center flex-wrap animate-fade-in [animation-delay:300ms]">
          <a href="#trial" className="btn-primary" onClick={scrollTo('#trial')}>
            Pulsuz Sınağa Başla <i className="fas fa-arrow-right"></i>
          </a>
          <a href="#membership" className="btn-outline" onClick={scrollTo('#membership')}>
            Üzvlük Paketlərinə Bax
          </a>
        </div>

        <div className="flex justify-center gap-[60px] mt-[70px] flex-wrap animate-fade-in [animation-delay:400ms]">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <h3
                ref={(el) => (countersRef.current[i] = el)}
                className="font-oswald text-[2.6rem] text-titan-cyan leading-none opacity-0"
                style={{ transition: 'opacity 0.4s ease' }}
              >
                {s.target}
              </h3>
              <p className="text-[0.85rem] text-titan-text-dim mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

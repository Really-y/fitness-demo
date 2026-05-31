'use client'

import { useState } from 'react'
import { useReveal } from './useReveal'

const faqs = [
  {
    q: 'Pulsuz sınaq necə işləyir?',
    a: '7 günlük pulsuz sınaqınız bütün avadanlıqlara, qrup dərslərinə, şkaf otaqlarına və məşqçilərimizlə pulsuz fitnes qiymətləndirməyə tam giriş verir. Başlamaq üçün kredit kartı tələb olunmur. Sınaq müddətində istənilən vaxt ləğv edə bilərsiniz.',
  },
  {
    q: 'Üzvlüyümü dondurub və ya ləğv edə bilərəm?',
    a: 'Bəli. Üzvlüyünüzü ildə 3 aya qədər (minimum 2 həftə) dondurmaq olar. Ləğv etmək üçün 30 gün bildiriş tələb olunur. Heç bir erkən ləğv haqqı yoxdur — biz hər ay sizin işinizi qazanmağa inanırıq.',
  },
  {
    q: 'Fərdi məşq təklif edirsiniz?',
    a: 'Əlbəttə. Bütün planlara ən azı 1 pulsuz qiymətləndirmə sessiyası daxildir. Pro və Premium-da fərdi məşq sessiyaları var və siz 15 sertifikatlı məşqçimizdən əlavə sessiyalar ala bilərsiniz.',
  },
  {
    q: 'Pik saatlar hansılardır?',
    a: 'Pik saatlar ümumiyyətlə həftəiçi 06:00–08:00 və 17:00–19:00 arasıdır. Daha sakit məşq istəyirsinizsə, səhər ortası (09:00–11:00) və günorta (12:00–15:00) ən az sıxlıq olan vaxtlardır. Pro və Premium üzvləri üçün 24/7 giriş mövcuddur.',
  },
  {
    q: 'Dayanacaq varmı?',
    a: 'Bəli! Binanın arxasında 80 maşınlıq pulsuz dayanacağımız var. Həmçinin velosiped saxlanması və əsas girişdən 200 metr məsafədə avtobus dayanacağı mövcuddur.',
  },
  {
    q: 'Tələbə və ya korporativ endirimlər varmı?',
    a: 'Bəli. Tələbələr etibarlı ID ilə istənilən planda 20% endirim alır. 5+ nəfərlik komandalar üçün korporativ paketlər də təklif edirik — xüsusi təklif üçün bizimlə əlaqə saxlayın.',
  },
]

export default function FAQ() {
  const ref = useReveal()
  const [activeIdx, setActiveIdx] = useState(0)

  return (
    <section className="section-pad" id="faq">
      <div className="container-page">
        <span className="section-label" ref={(el) => (ref.current[0] = el)}>FAQ</span>
        <h2 className="section-title" ref={(el) => (ref.current[1] = el)}>
          Tez-tez Verilən <span className="text-titan-cyan">Suallar</span>
        </h2>
        <p className="section-sub" ref={(el) => (ref.current[2] = el)}>
          Arenaya addım atmazdan əvvəl bilməli olduğunuz hər şey.
        </p>

        <div className="max-w-[800px] mx-auto flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              ref={(el) => (ref.current[3 + i] = el)}
              style={{ transitionDelay: `${i * 50}ms` }}
              className={`rounded-lg bg-titan-card border overflow-hidden transition-all duration-300 ${
                activeIdx === i ? 'border-titan-cyan' : 'border-white/5'
              }`}
            >
              <div
                className="p-5 flex items-center justify-between cursor-pointer font-semibold text-base select-none"
                onClick={() => setActiveIdx(activeIdx === i ? -1 : i)}
              >
                {faq.q}
                <i
                  className={`fas fa-chevron-down text-sm transition-all duration-300 ${
                    activeIdx === i ? 'rotate-180 text-titan-cyan' : 'text-titan-text-dim'
                  }`}
                ></i>
              </div>
              <div
                className={`overflow-hidden transition-all duration-[400ms] ${
                  activeIdx === i ? 'max-h-[300px] px-6 pb-5' : 'max-h-0 px-6'
                }`}
              >
                <p className="text-titan-text-dim text-[0.92rem]">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

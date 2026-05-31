'use client'

import { useReveal } from './useReveal'

const trainers = [
  {
    name: 'Markus Titan',
    role: 'Baş Məşqçi & Qurucu',
    tag: 'Baş Məşqçi',
    img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop',
    bio: '12 illik təcrübə. Keçmiş milli powerlifting çempionu. Güc məşqləri və atletik kondisiya üzrə mütəxəssis.',
    delay: 100,
  },
  {
    name: 'Sofia Reyes',
    role: 'Böyük Fitnes Məşqçisi',
    tag: 'Fitnes Məşqçisi',
    img: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=2070&auto=format&fit=crop',
    bio: '8 illik təcrübə. Sertifikatlı diyetoloq. HIIT, funksional məşq və fizika yarışları üzrə ekspert.',
    delay: 200,
  },
  {
    name: 'Derek Stoun',
    role: 'Güc & Kondisiya Məşqçisi',
    tag: 'Güc Məşqçisi',
    img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1974&auto=format&fit=crop',
    bio: '10 illik elit atlet təcrübəsi. CrossFit Level 3, idman reabilitasiyası və hərəkətlilik üzrə mütəxəssis.',
    delay: 300,
  },
]

export default function Trainers() {
  const ref = useReveal()

  return (
    <section className="section-pad bg-titan-dark" id="trainers">
      <div className="container-page">
        <span className="section-label" ref={(el) => (ref.current[0] = el)}>Elit Komanda</span>
        <h2 className="section-title" ref={(el) => (ref.current[1] = el)}>
          Ən Yaxşılarla <span className="text-titan-cyan">Məşq Et</span>
        </h2>
        <p className="section-sub" ref={(el) => (ref.current[2] = el)}>
          Sertifikatlı məşqçilərimiz Olimpiya səviyyəli təcrübə və fərdi diqqəti hər sessiyaya gətirir.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {trainers.map((t, i) => (
            <div
              key={t.name}
              ref={(el) => (ref.current[3 + i] = el)}
              style={{ transitionDelay: `${t.delay}ms` }}
              className="rounded-xl overflow-hidden bg-titan-card border border-white/5 transition-all duration-300 hover:border-titan-cyan hover:-translate-y-1.5"
            >
              <div className="h-[300px] bg-gradient-to-br from-[#1a1a2e] to-titan-card relative overflow-hidden">
                <span className="absolute top-4 left-4 bg-titan-cyan text-titan-black px-3.5 py-1 rounded-full text-[0.72rem] font-bold uppercase tracking-[0.5px] z-10">
                  {t.tag}
                </span>
                <img
                  src={t.img}
                  alt={t.name}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-85"
                />
              </div>
              <div className="p-6">
                <h4 className="font-oswald text-xl uppercase mb-1">{t.name}</h4>
                <div className="text-titan-cyan text-[0.82rem] font-semibold uppercase tracking-wider mb-2.5">
                  {t.role}
                </div>
                <p className="text-titan-text-dim text-[0.9rem]">{t.bio}</p>
                <div className="flex gap-3 mt-3.5">
                  {['instagram', 'x-twitter', 'linkedin-in'].map((s) => (
                    <a
                      key={s}
                      href="#"
                      className="w-9 h-9 rounded-full bg-white/[0.06] flex items-center justify-center text-titan-text-dim transition-all duration-300 hover:bg-titan-cyan hover:text-titan-black"
                    >
                      <i className={`fab fa-${s}`}></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

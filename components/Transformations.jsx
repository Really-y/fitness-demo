'use client'

import { useReveal } from './useReveal'

const data = [
  {
    name: 'James K. — 24 kq Arıqladı',
    desc: '"9 ayda 210-dan 186-a düşdüm. Qidalanma məşqçiliyi hər şeyi dəyişdi."',
    before: 'İyun 2025',
    after: 'Mart 2026',
  },
  {
    name: 'Maria L. — 18 kq Arıqladı',
    desc: '"HIIT dərsləri və fərdi məşq 12 həftədə bədənimi tamamilə dəyişdi."',
    before: 'Yanvar 2026',
    after: 'Aprel 2026',
  },
  {
    name: 'Alex R. — +35 lb Bench',
    desc: '"Bench pressdə 185-dən 220-yə çıxdım. Markusun proqramı inanılmazdır."',
    before: 'Avqust 2025',
    after: 'Fevral 2026',
  },
]

export default function Transformations() {
  const ref = useReveal()

  return (
    <section className="section-pad" id="transformations">
      <div className="container-page">
        <span className="section-label" ref={(el) => (ref.current[0] = el)}>Nəticələr</span>
        <h2 className="section-title" ref={(el) => (ref.current[1] = el)}>
          Gerçək <span className="text-titan-cyan">Dəyişimlər</span>
        </h2>
        <p className="section-sub" ref={(el) => (ref.current[2] = el)}>
          Hər üzvün bir hekayəsi var. Budur Titan Gym-də yaranan inanılmaz dəyişim hekayələrindən bəziləri.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {data.map((d, i) => (
            <div
              key={i}
              ref={(el) => (ref.current[3 + i] = el)}
              style={{ transitionDelay: `${100 + i * 100}ms` }}
              className="rounded-xl overflow-hidden bg-titan-card border border-white/5 transition-all duration-300 hover:border-titan-cyan hover:-translate-y-1"
            >
              <div className="flex relative h-[280px]">
                <div className="flex-1 flex items-center justify-center font-oswald text-2xl uppercase font-bold bg-gradient-to-br from-[#1a1a2e] to-[#2a2a3e] relative">
                  <span>Before</span>
                  <span className="absolute bottom-4 left-4 text-[0.75rem] font-bold tracking-wider px-3.5 py-1 rounded bg-black/60 backdrop-blur">
                    {d.before}
                  </span>
                </div>
                <div className="absolute top-0 bottom-0 left-1/2 w-[3px] bg-titan-cyan shadow-[0_0_12px_rgba(0,212,255,0.4)] z-[2] -translate-x-1/2"></div>
                <div className="flex-1 flex items-center justify-center font-oswald text-2xl uppercase font-bold bg-gradient-to-br from-[#0a2a2e] to-[#003a3e] text-titan-cyan relative">
                  <span>After</span>
                  <span className="absolute bottom-4 right-4 text-[0.75rem] font-bold tracking-wider px-3.5 py-1 rounded bg-black/60 backdrop-blur text-titan-cyan">
                    {d.after}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h4 className="font-oswald uppercase text-lg">{d.name}</h4>
                <p className="text-titan-text-dim text-[0.88rem]">{d.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

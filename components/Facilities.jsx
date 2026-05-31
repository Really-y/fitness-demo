'use client'

import { useReveal } from './useReveal'

const items = [
  { icon: 'dumbbell', title: 'Güc Zonası', desc: 'Power racklər, deadlift platformaları, Olimpiya stansiyaları və 5.000+ lb premium dəmir.' },
  { icon: 'heart-pulse', title: 'Kardio Arenası', desc: 'Ən son model treadmil, assault bike, avarçəkmə maşınları və HIIT sahəsi.' },
  { icon: 'apple-alt', title: 'Qidalanma Laboratoriyası', desc: 'Daxili yemək planı, əlavə mağazası və məşqdən sonra bərpa üçün smoothie bar.' },
  { icon: 'spa', title: 'Bərpa Suite', desc: 'İnfraqırmızı sauna, soyuq vannalar, kompressiya terapiyası və stretching studiyası.' },
  { icon: 'people-group', title: 'Qrup Studiyası', desc: 'Yoqa, pilates, boks və rəqs üçün geniş studiya — premium səs və işıqlandırma ilə.' },
  { icon: 'shower', title: 'Premium Şkaf Otaqları', desc: 'Fərdi şkaflar, duşlar, dəsmal servisi və premium ləvazimatlar bütün planlara daxildir.' },
]

export default function Facilities() {
  const ref = useReveal()

  return (
    <section className="section-pad" id="facilities">
      <div className="container-page">
        <span className="section-label" ref={(el) => (ref.current[0] = el)}>İmkanlar</span>
        <h2 className="section-title" ref={(el) => (ref.current[1] = el)}>
          Performans Üçün <span className="text-titan-cyan">İnşa Edilib</span>
        </h2>
        <p className="section-sub" ref={(el) => (ref.current[2] = el)}>
          30.000 kv ft premium məşq sahəsi — ən yaxşı avadanlıqlar və hər məqsəd üçün xüsusi zonalar.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((f, i) => (
            <div
              key={f.title}
              ref={(el) => (ref.current[3 + i] = el)}
              style={{ transitionDelay: `${50 + i * 50}ms` }}
              className="p-9 rounded-xl bg-titan-card border border-white/5 text-center transition-all duration-300 hover:border-titan-cyan hover:-translate-y-1"
            >
              <div className="w-16 h-16 rounded-[16px] bg-titan-cyan-dim flex items-center justify-center mx-auto mb-[18px] text-[1.6rem] text-titan-cyan">
                <i className={`fas fa-${f.icon}`}></i>
              </div>
              <h4 className="font-oswald text-xl uppercase mb-2">{f.title}</h4>
              <p className="text-titan-text-dim text-[0.9rem]">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

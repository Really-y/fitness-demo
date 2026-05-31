'use client'

import { useReveal } from './useReveal'

const plans = [
  {
    name: 'Basic',
    price: '29',
    desc: 'Yeni başlayanlar üçün mükəmməl seçim.',
    featured: false,
    features: [
      'Günlük 06:00–22:00 arası giriş',
      'Sərbəst çəki & maşın zonası',
      'Şkaf & duş imkanı',
      '1 pulsuz fitnes qiymətləndirmə',
      'Mobil tətbiq girişi',
    ],
    delay: 100,
  },
  {
    name: 'Pro',
    price: '59',
    desc: 'Daha çox istəyən idmançılar üçün.',
    featured: true,
    features: [
      'Limitsiz 24/7 giriş',
      'Bütün dərslər daxildir',
      '4 fərdi məşq sessiyası',
      'Qidalanma başlanğıc planı',
      'Qonaq biletləri (ayda 2)',
      'Prioritet avadanlıq bronu',
    ],
    delay: 200,
  },
  {
    name: 'Premium',
    price: '99',
    desc: 'Ən yüksək təcrübə — heç bir məhdudiyyət yoxdur.',
    featured: false,
    features: [
      'Pro-dakı hər şey',
      'Limitsiz fərdi məşq',
      'Fərdi yemək & əlavə planı',
      'Bərpa zonası (sauna, buz vannası)',
      'Eksklüziv Premium lounge',
      'Pulsuz Titan geyim dəsti',
    ],
    delay: 300,
  },
]

export default function Membership() {
  const ref = useReveal()

  const scrollTo = (id) => (e) => {
    e.preventDefault()
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="section-pad" id="membership">
      <div className="container-page">
        <span className="section-label" ref={(el) => (ref.current[0] = el)}>Qiymətlər</span>
        <h2 className="section-title" ref={(el) => (ref.current[1] = el)}>
          Silahını <span className="text-titan-cyan">Seç</span>
        </h2>
        <p className="section-sub" ref={(el) => (ref.current[2] = el)}>
          Bağlı müqavilə yoxdur. Hər plana tam giriş, şkaf otaqları və pulsuz fitnes qiymətləndirmə daxildir.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {plans.map((p, i) => (
            <div
              key={p.name}
              ref={(el) => (ref.current[3 + i] = el)}
              style={{ transitionDelay: `${p.delay}ms` }}
              className={`rounded-xl p-10 border transition-all duration-300 flex flex-col ${
                p.featured
                  ? 'relative border-titan-cyan bg-gradient-to-br from-titan-card to-titan-cyan-dim/20 scale-[1.03] hover:-translate-y-1.5'
                  : 'bg-titan-card border-white/5 hover:border-titan-cyan hover:-translate-y-1.5'
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-titan-cyan text-titan-black px-5 py-1.5 rounded-full text-[0.78rem] font-bold uppercase tracking-wider">
                  Ən Populyar
                </span>
              )}
              <div className="font-oswald text-2xl uppercase mb-1.5">{p.name}</div>
              <div className="font-oswald text-[3.2rem] leading-none mb-1">
                ₼{p.price} <span className="text-base text-titan-text-dim font-normal font-inter">/ay</span>
              </div>
              <p className="text-titan-text-dim text-[0.92rem] mb-6 pb-6 border-b border-white/5">
                {p.desc}
              </p>
              <ul className="flex-1 mb-7 space-y-2.5">
                {p.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-3 text-[0.92rem] py-1.5 border-b border-white/[0.04]">
                    <i className="fas fa-check text-titan-cyan text-sm w-[18px]"></i>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#trial"
                className={p.featured ? 'btn-primary justify-center w-full' : 'btn-dark justify-center w-full'}
                onClick={scrollTo('#trial')}
              >
                Başla {p.featured && <i className="fas fa-arrow-right"></i>}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

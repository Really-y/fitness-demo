'use client'

import { useReveal } from './useReveal'

const testimonials = [
  {
    text: 'Həyatımda verdiyim ən yaxşı qərar. Məşqçilər həqiqətən formanıza və irəliləyişinizə əhəmiyyət verir. Bu sadəcə bir idman zalı deyil — sizi məsuliyyətli edən bir ailədir.',
    initials: 'JD',
    name: 'Ceyk D.',
    tag: 'Pro Üzv, 14 ay',
  },
  {
    text: 'Təkcə Premium üzvlüyün bərpa suite-i buna dəyər. Sauna, soyuq vanna, kompressiya — iki qat sürətli bərpa edirəm və hər səhər inanılmaz hiss edirəm.',
    initials: 'CP',
    name: 'Xloe P.',
    tag: 'Premium Üzv, 8 ay',
  },
  {
    text: 'Bu şəhərdə 10+ idman zalında olmuşam. Titan tamam başqa səviyyədədir. Avadanlıqlar mükəmməl, atmosfer güclü və istiqanlıdır. Nəticələr özü üçün danışır.',
    initials: 'MT',
    name: 'Markus T.',
    tag: 'Basic Üzv, 6 ay',
  },
]

export default function Testimonials() {
  const ref = useReveal()

  return (
    <section className="section-pad bg-titan-dark" id="testimonials">
      <div className="container-page">
        <span className="section-label" ref={(el) => (ref.current[0] = el)}>Rəylər</span>
        <h2 className="section-title" ref={(el) => (ref.current[1] = el)}>
          Üzvlərimiz <span className="text-titan-cyan">Nə Deyir</span>
        </h2>
        <p className="section-sub" ref={(el) => (ref.current[2] = el)}>
          Bizim sözümüzə yox, Titan icmasının sözünə inanın.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              ref={(el) => (ref.current[3 + i] = el)}
              style={{ transitionDelay: `${100 + i * 100}ms` }}
              className="p-8 rounded-xl bg-titan-card border border-white/5 transition-all duration-300 hover:border-titan-cyan hover:-translate-y-1"
            >
              <div className="text-[2.4rem] leading-none text-titan-cyan opacity-40">&ldquo;</div>
              <p className="text-[0.95rem] text-titan-text-dim italic mb-5">{t.text}</p>
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-titan-cyan-dim to-[#1a1a2e] flex items-center justify-center font-bold text-titan-cyan text-lg">
                  {t.initials}
                </div>
                <div>
                  <strong className="text-[0.92rem] block">{t.name}</strong>
                  <span className="text-[0.8rem] text-titan-text-dim">{t.tag}</span>
                  <div className="text-titan-cyan text-[0.82rem] tracking-wider mt-0.5">★★★★★</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

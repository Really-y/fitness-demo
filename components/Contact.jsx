'use client'

import { useReveal } from './useReveal'

const items = [
  { icon: 'fa-location-dot', title: 'Ünvan', lines: ['1420 Titan Bulvarı, Suite 100', 'Austin, TX 78701'] },
  { icon: 'fa-phone', title: 'Telefon', lines: ['(512) 555-0142'] },
  { icon: 'fa-envelope', title: 'E-poçt', lines: ['hello@titangym.com'] },
  { icon: 'fa-clock', title: 'İş Saatları', lines: ['B.e – Cümə: 05:00 – 23:00', 'Şənbə – Bazar: 06:00 – 22:00', 'Pro/Premium: 24/7 Giriş'] },
]

export default function Contact() {
  const ref = useReveal()

  return (
    <section className="section-pad bg-titan-dark" id="contact">
      <div className="container-page">
        <span className="section-label" ref={(el) => (ref.current[0] = el)}>Əlaqə</span>
        <h2 className="section-title" ref={(el) => (ref.current[1] = el)}>
          Bizimlə <span className="text-titan-cyan">Əlaqə Saxla</span>
        </h2>
        <p className="section-sub" ref={(el) => (ref.current[2] = el)}>
          Başlamağa hazırsan? Gəl, zəng et və ya bizə yaz. 24/7 buradayıq.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="flex flex-col gap-6">
            {items.map((item, i) => (
              <div
                key={item.title}
                ref={(el) => (ref.current[3 + i] = el)}
                style={{ transitionDelay: `${i * 50}ms` }}
                className="flex gap-4 items-start"
              >
                <div className="w-12 h-12 min-w-[48px] rounded-xl bg-titan-cyan-dim flex items-center justify-center text-titan-cyan text-lg">
                  <i className={`fas ${item.icon}`}></i>
                </div>
                <div>
                  <h4 className="font-oswald text-base uppercase mb-0.5">{item.title}</h4>
                  {item.lines.map((line, j) => (
                    <p key={j} className="text-titan-text-dim text-[0.9rem]">{line}</p>
                  ))}
                </div>
              </div>
            ))}

            <div
              ref={(el) => (ref.current[8] = el)}
              style={{ transitionDelay: '200ms' }}
              className="flex gap-4 items-start"
            >
              <div className="w-12 h-12 min-w-[48px] rounded-xl bg-titan-cyan-dim flex items-center justify-center text-titan-cyan text-lg">
                <i className="fab fa-whatsapp"></i>
              </div>
              <div>
                <h4 className="font-oswald text-base uppercase mb-0.5">WhatsApp</h4>
                <p className="text-titan-text-dim text-[0.9rem]">5 dəqiqə içində cavab</p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#25d366] text-white font-bold text-[0.92rem] mt-2.5 transition-all duration-300 hover:shadow-[0_0_24px_rgba(37,211,102,0.4)] hover:-translate-y-0.5"
                >
                  <i className="fab fa-whatsapp"></i> WhatsApp-da Yaz
                </a>
              </div>
            </div>
          </div>

          <div
            ref={(el) => (ref.current[9] = el)}
            style={{ transitionDelay: '200ms' }}
            className="rounded-xl overflow-hidden h-[380px] bg-titan-card border border-white/5 flex items-center justify-center text-titan-text-dim text-[0.92rem]"
          >
            <div className="text-center p-10">
              <i className="fas fa-map-pin" style={{ fontSize: '2.4rem', color: '#00d4ff', marginBottom: '16px', display: 'block' }}></i>
              <p>İnteraktiv Xəritə</p>
              <p className="text-[0.82rem] mt-2">1420 Titan Blvd, Austin, TX 78701</p>
              <div className="flex justify-center gap-2 mt-5">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className={`w-2 h-2 rounded-full bg-titan-cyan animate-pulse-dot`}
                    style={{ animationDelay: `${i * 0.3}s` }}
                  ></span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

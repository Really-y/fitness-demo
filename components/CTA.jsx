'use client'

import { useReveal } from './useReveal'

export default function CTA() {
  const ref = useReveal()

  return (
    <section className="section-pad relative overflow-hidden" id="trial">
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,212,255,0.15) 0%, transparent 60%), linear-gradient(135deg, #0a0a0f 0%, #0d0d1a 100%)',
        }}
      />
      <div className="container-page relative z-10">
        <div
          ref={(el) => (ref.current[0] = el)}
          className="text-center py-20 px-10 rounded-xl border border-titan-cyan/15 bg-titan-card/50 backdrop-blur-lg"
        >
          <h2 className="font-oswald text-[clamp(2rem,4.5vw,3.2rem)] uppercase mb-4">
            Titan Olmağa <span className="text-titan-cyan">Hazırsan</span>?
          </h2>
          <p className="text-titan-text-dim text-lg max-w-[520px] mx-auto mb-8">
            7 günlük pulsuz sınağa başlayın. Tam giriş, limitsiz dərslər, heç bir öhdəlik. İlk sessiya bizdən.
          </p>
          <a
            href="#contact"
            className="btn-primary text-lg py-[18px] px-11"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Pulsuz Sınağı Qazan <i className="fas fa-arrow-right"></i>
          </a>
          <div className="flex justify-center gap-8 mt-8 flex-wrap">
            {[
              ['fa-check-circle', 'Kredit kartı tələb olunmur'],
              ['fa-check-circle', 'Pulsuz fitnes qiymətləndirmə'],
              ['fa-check-circle', 'İstənilən vaxt ləğv et'],
            ].map(([icon, text], i) => (
              <span key={i} className="flex items-center gap-2 text-[0.88rem] text-titan-text-dim">
                <i className={`fas ${icon} text-titan-cyan`}></i> {text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

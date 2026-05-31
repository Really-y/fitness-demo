'use client'

import { useReveal } from './useReveal'

const days = [
  {
    name: 'Bazar ertəsi',
    classes: [
      { time: '06:00', name: 'HIIT İgnite', trainer: 'Sofia R.' },
      { time: '09:00', name: 'Güc Yoqası', trainer: 'Derek S.' },
      { time: '17:30', name: 'Dəmir Pompası', trainer: 'Markus T.' },
      { time: '19:00', name: 'Boks', trainer: 'Sofia R.' },
    ],
  },
  {
    name: 'Çərşənbə axşamı',
    classes: [
      { time: '06:00', name: 'Bədən Çəkisi', trainer: 'Derek S.' },
      { time: '10:00', name: 'Pilates Axını', trainer: 'Sofia R.' },
      { time: '16:30', name: 'Olimpiya Qaldırma', trainer: 'Markus T.' },
      { time: '18:30', name: 'Zumba', trainer: 'Qonaq' },
    ],
  },
  {
    name: 'Çərşənbə',
    classes: [
      { time: '06:00', name: 'HIIT İgnite', trainer: 'Sofia R.' },
      { time: '09:00', name: 'Güc Əsasları', trainer: 'Markus T.' },
      { time: '17:00', name: 'Spin', trainer: 'Derek S.' },
      { time: '19:30', name: 'Bərpa Axını', trainer: 'Sofia R.' },
    ],
  },
  {
    name: 'Cümə axşamı',
    classes: [
      { time: '06:00', name: 'Bədən Çəkisi', trainer: 'Derek S.' },
      { time: '10:00', name: 'Pilates Axını', trainer: 'Sofia R.' },
      { time: '16:30', name: 'Dəmir Pompası', trainer: 'Markus T.' },
      { time: '18:30', name: 'Boks', trainer: 'Sofia R.' },
    ],
  },
  {
    name: 'Cümə',
    classes: [
      { time: '06:00', name: 'HIIT İgnite', trainer: 'Sofia R.' },
      { time: '09:00', name: 'Güc Yoqası', trainer: 'Derek S.' },
      { time: '17:00', name: 'Olimpiya Qaldırma', trainer: 'Markus T.' },
      { time: '19:00', name: 'Spin', trainer: 'Derek S.' },
    ],
  },
  {
    name: 'Həftə sonu',
    classes: [
      { time: '08:00', name: 'Həftə Sonu Döyüşçüsü', trainer: 'Markus T.' },
      { time: '10:00', name: 'Ailə Yoqası', trainer: 'Sofia R.' },
      { time: '12:00', name: 'Açıq Gimnastika Zalası', trainer: 'Bütün Məşqçilər' },
    ],
  },
]

export default function Schedule() {
  const ref = useReveal()

  return (
    <section className="section-pad bg-titan-dark" id="schedule">
      <div className="container-page">
        <span className="section-label" ref={(el) => (ref.current[0] = el)}>Cədvəl</span>
        <h2 className="section-title" ref={(el) => (ref.current[1] = el)}>
          Həftəlik <span className="text-titan-cyan">Proqram</span>
        </h2>
        <p className="section-sub" ref={(el) => (ref.current[2] = el)}>
          Hər həftə 50+ dərs — səhərdən axşama qədər. Yerinizi Titan tətbiqi ilə bron edin.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {days.map((d, i) => (
            <div
              key={d.name}
              ref={(el) => (ref.current[3 + i] = el)}
              style={{ transitionDelay: `${50 + i * 50}ms` }}
              className="p-6 rounded-xl bg-titan-card border border-white/5 text-center transition-all duration-300 hover:border-titan-cyan"
            >
              <h5 className="font-oswald text-lg uppercase mb-4 text-titan-cyan">{d.name}</h5>
              {d.classes.map((c, j) => (
                <div key={j} className="py-2.5 border-b border-white/[0.04] last:border-none">
                  <div className="text-[0.78rem] text-titan-text-dim font-semibold">{c.time}</div>
                  <div className="text-[0.92rem] font-semibold my-0.5">{c.name}</div>
                  <div className="text-[0.78rem] text-titan-text-dim">{c.trainer}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

'use client'

import { useEffect, useRef } from 'react'

export function useReveal() {
  const ref = useRef([])
  useEffect(() => {
    // Başlanğıcda gizlət — JS yüklənməyincə elementlər görünməsin
    ref.current.forEach((el) => {
      if (el) {
        el.style.opacity = '0'
        el.style.transform = 'translateY(24px)'
        el.style.transition = 'opacity 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      }
    })

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.style.opacity = '1'
            e.target.style.transform = 'translateY(0)'
            obs.unobserve(e.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    ref.current.forEach((el) => el && obs.observe(el))
    return () => obs.disconnect()
  }, [])
  return ref
}

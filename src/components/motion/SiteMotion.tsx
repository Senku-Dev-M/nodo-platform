'use client'

import { useRef } from 'react'
import { usePathname } from 'next/navigation'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function SiteMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useGSAP(() => {
    const mm = gsap.matchMedia()
    const scope = root.current
    if (!scope) return
    const heroes = scope.querySelectorAll('[data-node-hero]')
    const staggered = scope.querySelectorAll('[data-node-stagger] > *')
    const paths = scope.querySelectorAll('[data-node-path]')
    const points = scope.querySelectorAll('[data-node-point]')
    const reveals = scope.querySelectorAll('[data-node-reveal]')
    const motionLine = scope.querySelector('.node-motion-line')
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set([...heroes, ...reveals, ...staggered, ...paths, ...points], { clearProps: 'all' })
      if (motionLine) gsap.set(motionLine, { scaleY: 1 })
    })
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (heroes.length) gsap.from(heroes, { autoAlpha: 0, y: 46, rotation: .4, duration: .82, stagger: .09, ease: 'power3.out' })
      if (staggered.length) gsap.from(staggered, { autoAlpha: 0, y: 28, duration: .62, stagger: .075, ease: 'power2.out', delay: .16 })
      if (paths.length) gsap.from(paths, { strokeDasharray: 900, strokeDashoffset: 900, duration: 1.35, ease: 'power2.inOut', delay: .25 })
      if (points.length) gsap.from(points, { scale: 0, transformOrigin: 'center', duration: .5, stagger: .1, ease: 'back.out(1.8)', delay: .45 })
      gsap.set(reveals, { opacity: 0, y: 34 })
      ScrollTrigger.batch(reveals, {
        start: 'top 88%', once: true, interval: .08, batchMax: 5,
        onEnter: (items) => gsap.to(items, { opacity: 1, y: 0, duration: .7, stagger: .08, ease: 'power3.out', overwrite: true }),
      })
      if (motionLine) gsap.fromTo(motionLine, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .25 } })
    })
    ScrollTrigger.refresh()
    return () => mm.revert()
  }, { scope: root, dependencies: [pathname], revertOnUpdate: true })

  return <div ref={root}><span className="node-motion-line" aria-hidden />{children}</div>
}

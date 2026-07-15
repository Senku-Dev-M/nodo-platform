'use client'

import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import type { SimulationDefinition } from '@/content/types'
import styles from './SimulationShell.module.css'

export function SimulationShell({ definition }: { definition: SimulationDefinition }) {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [reduced, setReduced] = useState(false)
  const current = definition.steps[step]
  useEffect(() => { const query = matchMedia('(prefers-reduced-motion: reduce)'); const sync = () => setReduced(query.matches); sync(); query.addEventListener('change', sync); return () => query.removeEventListener('change', sync) }, [])
  useEffect(() => {
    if (!playing || reduced) return
    const timer = window.setInterval(() => setStep((value) => value >= definition.steps.length - 1 ? 0 : value + 1), 1400 / speed)
    return () => window.clearInterval(timer)
  }, [definition.steps.length, playing, reduced, speed])
  const progress = useMemo(() => ((step + 1) / definition.steps.length) * 100, [definition.steps.length, step])
  const next = () => setStep((value) => value >= definition.steps.length - 1 ? 0 : value + 1)
  return <section className={styles.sim} aria-label={`Simulación: ${definition.title}`} id={`sim-${definition.id}`} data-node-reveal>
    <header><div><span>Experiencia interactiva</span><h2>{definition.title}</h2><p>{definition.description}</p></div><div className={styles.controls}><button aria-label={playing ? 'Pausar simulación' : 'Reproducir simulación'} disabled={reduced} onClick={() => setPlaying((value) => !value)} type="button">{playing ? <Pause /> : <Play />}</button><button aria-label="Siguiente paso" onClick={next} type="button"><SkipForward /></button><button aria-label="Reiniciar" onClick={() => { setStep(0); setPlaying(false) }} type="button"><RotateCcw /></button><label>Velocidad<select value={speed} onChange={(event) => setSpeed(Number(event.target.value))}><option value={0.5}>0.5×</option><option value={1}>1×</option><option value={2}>2×</option></select></label></div></header>
    {definition.mode === 'subnet' ? <SubnetExplorer /> : definition.mode === 'types' ? <TypesExplorer definition={definition} /> : <div className={styles.stage}><div className={styles.track} aria-hidden><i style={{ width: `${progress}%` }} /></div><div className={styles.nodes}>{definition.steps.map((item, index) => <button className={index === step ? styles.current : index < step ? styles.done : ''} onClick={() => setStep(index)} type="button" key={item.label}><span>{index + 1}</span><b>{item.label}</b></button>)}</div><div className={styles.observation} aria-live="polite"><span>Estado observable</span><strong>{current.label}</strong><p>{current.detail}</p>{current.value && <code>{current.value}</code>}</div></div>}
    <details className={styles.alternative}><summary>Alternativa textual</summary><p>{definition.textualAlternative}</p></details>
  </section>
}

function TypesExplorer({ definition }: { definition: SimulationDefinition }) {
  const [selected, setSelected] = useState(0)
  const item = definition.steps[selected]
  return <div className={styles.types}><div role="list">{definition.steps.map((type, index) => <button className={index === selected ? styles.current : ''} onClick={() => setSelected(index)} type="button" key={type.label}><code>{type.label}</code><span>{type.detail}</span></button>)}</div><output><span>Declaración de ejemplo</span><code>{item.label} valor = {item.value};</code><p>{item.detail}</p></output></div>
}

function SubnetExplorer() {
  const [prefix, setPrefix] = useState(26)
  const addresses = 2 ** (32 - prefix)
  return <div className={styles.subnet}><label>Prefijo CIDR <strong>/{prefix}</strong><input min="24" max="30" value={prefix} onChange={(event) => setPrefix(Number(event.target.value))} type="range" /></label><div><span><small>Direcciones</small><strong>{addresses}</strong></span><span><small>Hosts útiles</small><strong>{Math.max(0, addresses - 2)}</strong></span><span><small>Salto</small><strong>{addresses}</strong></span><span><small>Máscara</small><strong>{prefixToMask(prefix)}</strong></span></div></div>
}

function prefixToMask(prefix: number) { return Array.from({ length: 4 }, (_, index) => { const bits = Math.max(0, Math.min(8, prefix - index * 8)); return 256 - 2 ** (8 - bits) }).join('.') }

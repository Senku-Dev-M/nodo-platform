'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import styles from './LessonContent.module.css'

type Explanation = { line?: number; title?: string; what?: string; why?: string; teaches?: string; output?: string }

export function InteractiveCode({ title, desc, code, output, explanations }: { title?: string; desc?: string; code: string; output?: unknown; explanations?: Explanation[] }) {
  const [tab, setTab] = useState<'code' | 'result' | 'explain'>('code')
  const [copied, setCopied] = useState(false)
  const result = Array.isArray(output) ? output.join('\n') : String(output ?? 'Sin salida visible.')
  async function copy() { await navigator.clipboard.writeText(code); setCopied(true); window.setTimeout(() => setCopied(false), 1600) }
  return <section className={styles.interactiveCode} id={slug(title ?? 'codigo')}><header><div><span>Laboratorio de código</span><h2>{title}</h2>{desc && <p>{desc}</p>}</div><button onClick={copy} type="button">{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Copiado' : 'Copiar'}</button></header><div className={styles.tabs} role="tablist" aria-label="Vista del ejemplo">{(['code','explain','result'] as const).map((item) => <button aria-selected={tab === item} role="tab" onClick={() => setTab(item)} type="button" key={item}>{item === 'code' ? 'Código' : item === 'explain' ? 'Explicación' : 'Resultado'}</button>)}</div><div className={styles.tabPanel} role="tabpanel">{tab === 'code' && <pre><code>{code}</code></pre>}{tab === 'result' && <pre className={styles.output}><code>{result}</code></pre>}{tab === 'explain' && <div className={styles.lineExplanations}>{(explanations ?? []).map((item, index) => <article key={`${item.line}-${index}`}><b>{item.line ? `Línea ${item.line}` : index + 1}</b><div><strong>{item.title}</strong><p>{item.what}</p>{item.why && <small>{item.why}</small>}</div></article>)}</div>}</div></section>
}

function slug(value: string) { return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') }

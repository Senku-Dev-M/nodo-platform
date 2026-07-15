'use client'

import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import styles from './LessonContent.module.css'

export function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)
  async function copy() {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }
  return <button className={styles.copyButton} onClick={copy} type="button">{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Copiado' : 'Copiar'}</button>
}

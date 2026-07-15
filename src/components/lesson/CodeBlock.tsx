import { codeToHtml } from 'shiki'
import { CopyButton } from './CopyButton'
import styles from './LessonContent.module.css'

export async function CodeBlock({ code, language = 'csharp', title = 'Código' }: { code: string; language?: string; title?: string }) {
  let html: string
  try { html = await codeToHtml(code, { lang: language, theme: 'github-dark-default' }) }
  catch { html = await codeToHtml(code, { lang: 'text', theme: 'github-dark-default' }) }
  return <figure className={styles.codeBlock}><figcaption><span>{title}</span><CopyButton code={code} /></figcaption><div dangerouslySetInnerHTML={{ __html: html }} /></figure>
}

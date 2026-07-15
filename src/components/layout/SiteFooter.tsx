import Link from 'next/link'
import { ExternalLink } from 'lucide-react'
import styles from './SiteFooter.module.css'

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      <div className={`${styles.main} shell`}>
        <div><strong>NODO<sup>•</sup></strong><p>Conecta conceptos. Construye criterio. Haz que el código tenga sentido.</p></div>
        <div className={styles.links}><Link href="/cursos">Explorar cursos</Link><Link href="/buscar">Buscar una lección</Link></div>
      </div>
      <div className={styles.credit} id="autor">
        <div className={`${styles.creditInner} shell`}>
          <p>© <time dateTime={String(year)}>{year}</time> NODO <span>/</span> Todos los derechos reservados.</p>
          <p>Creado por <a href="https://rodrigo-tech-portfolio-v2.vercel.app/" target="_blank" rel="noreferrer" aria-label="Portafolio de Rodrigo Machaca Aruquipa, se abre en una pestaña nueva">Rodrigo Machaca Aruquipa <ExternalLink aria-hidden size={15} /></a></p>
        </div>
      </div>
    </footer>
  )
}

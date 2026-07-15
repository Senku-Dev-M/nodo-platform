import Link from 'next/link'
import { Network, Search } from 'lucide-react'
import styles from './SiteHeader.module.css'

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`${styles.inner} shell`}>
        <Link className={styles.brand} href="/" aria-label="NODO, inicio">
          <span className={styles.mark}><Network size={24} aria-hidden /></span>
          <span>NODO<sup>•</sup></span>
        </Link>
        <nav aria-label="Navegación principal">
          <Link href="/cursos">Rutas</Link>
          <Link className={styles.search} href="/buscar"><Search size={18} aria-hidden /><span>Buscar</span></Link>
        </nav>
      </div>
    </header>
  )
}

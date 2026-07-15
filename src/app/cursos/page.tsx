import type { Metadata } from 'next'
import { CourseExplorer } from '@/components/catalog/CourseExplorer'
import { courses } from '@/content/catalog'
import styles from './page.module.css'

export const metadata: Metadata = { title: 'Cursos', description: 'Explora seis rutas públicas de tecnología con 62 lecciones.' }

export default function CoursesPage() {
  return (
    <main id="contenido" className={`${styles.page} shell`}>
      <header className={styles.header} data-node-hero><span>ÍNDICE / 01—06</span><p className="eyebrow">Mapa de rutas</p><h1>Elige dónde<br />conectar.</h1><p>Filtra por nivel o busca una tecnología. Cada ruta une fundamentos, código, práctica y criterio técnico.</p></header>
      <CourseExplorer courses={courses} />
    </main>
  )
}

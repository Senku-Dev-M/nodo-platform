import type { Metadata } from 'next'
import { LessonSearch } from '@/components/search/LessonSearch'
import { allLessons } from '@/content/catalog'
import styles from './page.module.css'

export const metadata: Metadata = { title: 'Buscar', description: 'Busca dentro de las 62 lecciones de NODO.' }

export default function SearchPage() {
  const entries = allLessons.map(({ course, lesson }) => ({ course: { id: course.id, title: course.title }, lesson }))
  return <main id="contenido" className={`${styles.page} shell`}><header data-node-hero><p className="eyebrow">Biblioteca de 62 lecciones</p><h1>Busca por concepto, no por menú.</h1><p>Escribe una tecnología, un tipo de dato, una herramienta o una duda concreta.</p></header><LessonSearch entries={entries} /></main>
}

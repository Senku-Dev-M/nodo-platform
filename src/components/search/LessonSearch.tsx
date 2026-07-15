'use client'

import Link from 'next/link'
import { ArrowRight, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { Course, LessonMetadata } from '@/content/types'
import styles from './LessonSearch.module.css'

type Entry = { course: Pick<Course, 'id' | 'title'>; lesson: LessonMetadata }

export function LessonSearch({ entries }: { entries: Entry[] }) {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('Todos')
  const types = ['Todos', ...new Set(entries.map(({ lesson }) => lesson.type))]
  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase('es')
    return entries.filter(({ course, lesson }) => {
      const haystack = `${course.title} ${lesson.title} ${lesson.subtitle ?? ''} ${lesson.searchableText ?? ''} ${lesson.tags.join(' ')}`.toLocaleLowerCase('es')
      return (type === 'Todos' || lesson.type === type) && (!needle || haystack.includes(needle))
    })
  }, [entries, query, type])

  return (
    <div>
      <div className={styles.controls}>
        <label><Search aria-hidden /><span className="sr-only">Buscar lecciones</span><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ej. int, DHCP, arrays, pruebas…" /></label>
        <div className={styles.pills} aria-label="Filtrar por formato">{types.map((item) => <button className={item === type ? styles.active : ''} onClick={() => setType(item)} type="button" key={item}>{item}</button>)}</div>
      </div>
      <p className={styles.resultCount} aria-live="polite">{filtered.length} resultados</p>
      <div className={styles.results}>
        {filtered.slice(0, 80).map(({ course, lesson }) => <Link data-node-reveal href={`/cursos/${course.id}/${lesson.id}`} key={`${course.id}/${lesson.id}`}><span><small>{course.title} · {lesson.type}</small><strong>{lesson.title}</strong><em>{lesson.subtitle}</em></span><ArrowRight aria-hidden /></Link>)}
      </div>
    </div>
  )
}

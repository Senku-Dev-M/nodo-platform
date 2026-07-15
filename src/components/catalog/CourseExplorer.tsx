'use client'

import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import type { Course } from '@/content/types'
import { CourseIndex } from './CourseIndex'
import styles from './CourseExplorer.module.css'

export function CourseExplorer({ courses }: { courses: Course[] }) {
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState('Todos')
  const levels = ['Todos', ...new Set(courses.map((course) => course.level).filter(Boolean))] as string[]
  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase('es')
    return courses.filter((course) => {
      const levelMatches = level === 'Todos' || course.level === level
      const text = `${course.title} ${course.description} ${(course.topics ?? []).join(' ')}`.toLocaleLowerCase('es')
      return levelMatches && (!needle || text.includes(needle))
    })
  }, [courses, level, query])

  return (
    <div>
      <div className={styles.toolbar}>
        <label className={styles.search}><Search size={20} aria-hidden /><span className="sr-only">Buscar cursos</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="¿Qué quieres aprender?" /></label>
        <label className={styles.select}><SlidersHorizontal size={18} aria-hidden /><span className="sr-only">Nivel</span><select value={level} onChange={(event) => setLevel(event.target.value)}>{levels.map((item) => <option key={item}>{item}</option>)}</select></label>
      </div>
      <p className={styles.count} aria-live="polite">{filtered.length} {filtered.length === 1 ? 'curso encontrado' : 'cursos encontrados'}</p>
      <CourseIndex courses={filtered} />
    </div>
  )
}

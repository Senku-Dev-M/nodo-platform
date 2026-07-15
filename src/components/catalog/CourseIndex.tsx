import Link from 'next/link'
import { ArrowUpRight, Bot, Braces, GitBranch, Network, ShieldCheck, TerminalSquare } from 'lucide-react'
import type { Course } from '@/content/types'
import styles from './CourseIndex.module.css'

const icons = {
  'redes-computacionales-1': Network,
  'desarrollo-software': GitBranch,
  'ingenieria-calidad-software-2': ShieldCheck,
  'programacion-1': TerminalSquare,
  'programacion-3': Braces,
  'robotica-arduino': Bot,
}

export function CourseIndex({ courses, limit }: { courses: Course[]; limit?: number }) {
  return (
    <div className={styles.index}>
      {courses.slice(0, limit).map((course, index) => {
        const Icon = icons[course.id as keyof typeof icons] ?? Braces
        return (
          <Link className={styles.row} href={`/cursos/${course.id}`} data-node-reveal key={course.id}>
            <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
            <span className={styles.icon}><Icon aria-hidden size={24} /></span>
            <span className={styles.main}><strong>{course.title}</strong><small>{course.description}</small></span>
            <span className={styles.meta}><b>{course.lessons.length}</b> lecciones</span>
            <span className={styles.arrow}><ArrowUpRight aria-hidden /></span>
          </Link>
        )
      })}
    </div>
  )
}

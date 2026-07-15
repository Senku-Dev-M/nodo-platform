import Link from 'next/link'
import { ArrowRight, Beaker, BookOpen, Clock3 } from 'lucide-react'
import type { Course } from '@/content/types'
import styles from './CourseSyllabus.module.css'

export function CourseSyllabus({ course }: { course: Course }) {
  return (
    <div className={styles.syllabus}>
      {course.modules.map((module, moduleIndex) => (
        <section className={styles.module} data-node-reveal key={module.id}>
          <header><span>{String(moduleIndex + 1).padStart(2, '0')}</span><div><h2>{module.title}</h2>{module.desc && <p>{module.desc}</p>}</div><small>{module.lessons.length} {module.lessons.length === 1 ? 'lección' : 'lecciones'}</small></header>
          <div className={styles.lessons}>
            {module.lessons.map((lesson, index) => (
              <Link href={`/cursos/${course.id}/${lesson.id}`} key={lesson.id}>
                <span className={styles.lessonNumber}>{String(index + 1).padStart(2, '0')}</span>
                <span className={styles.lessonMain}><strong>{lesson.title}</strong><small>{lesson.subtitle}</small></span>
                <span className={styles.lessonMeta}>{lesson.type === 'Laboratorio' ? <Beaker size={16} /> : <BookOpen size={16} />}{lesson.type}<i><Clock3 size={15} />{lesson.duration}</i></span>
                <ArrowRight className={styles.arrow} aria-hidden />
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

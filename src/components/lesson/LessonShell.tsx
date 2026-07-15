import Link from 'next/link'
import { ArrowLeft, ArrowRight, BookOpen, Clock3, List, Menu } from 'lucide-react'
import type { Course, LessonMetadata } from '@/content/types'
import { firstOutcome, getLessonNeighbors } from '@/content/catalog'
import styles from './LessonShell.module.css'

export function LessonShell({ course, lesson, children }: { course: Course; lesson: LessonMetadata; children: React.ReactNode }) {
  const { previous, next } = getLessonNeighbors(course, lesson)
  const headings = (lesson.content.sections ?? []).map((section) => section.title).filter((title): title is string => Boolean(title)).slice(0, 12)
  return (
    <main id="contenido" className={styles.page}>
      <details className={styles.mobileCurriculum}><summary><Menu /> Abrir temario</summary><Curriculum course={course} lesson={lesson} /></details>
      <aside className={styles.curriculum}><Curriculum course={course} lesson={lesson} /></aside>
      <div className={styles.center}>
        <header className={styles.lessonHeader} id="inicio" data-node-hero>
          <Link href={`/cursos/${course.id}`}>{course.title}</Link>
          <div className={styles.meta}><span>{lesson.module.title}</span><i>{lesson.type}</i><i><Clock3 size={15} />{lesson.duration}</i></div>
          <h1>{lesson.title}</h1>
          {lesson.subtitle && <p>{lesson.subtitle}</p>}
          {firstOutcome(lesson) && <div className={styles.outcome}><strong>Al finalizar podrás:</strong> {firstOutcome(lesson)}</div>}
        </header>
        <div className={styles.reading}>{children}</div>
        <nav className={styles.prevNext} aria-label="Navegación entre lecciones">
          {previous ? <Link href={`/cursos/${course.id}/${previous.id}`}><ArrowLeft /><span><small>Anterior</small><strong>{previous.title}</strong></span></Link> : <span />}
          {next ? <Link href={`/cursos/${course.id}/${next.id}`}><span><small>Siguiente</small><strong>{next.title}</strong></span><ArrowRight /></Link> : <Link href={`/cursos/${course.id}`}><span><small>Terminaste</small><strong>Volver al curso</strong></span><ArrowRight /></Link>}
        </nav>
      </div>
      <aside className={styles.toc}><div><span><List size={16} /> En esta lección</span><a href="#inicio">Inicio</a>{headings.map((heading) => <a href={`#${slug(heading)}`} key={heading}>{heading}</a>)}</div></aside>
    </main>
  )
}

function Curriculum({ course, lesson }: { course: Course; lesson: LessonMetadata }) {
  return <div className={styles.curriculumInner}><Link className={styles.courseTitle} href={`/cursos/${course.id}`}><BookOpen /> <span><small>{course.code ?? 'Curso'}</small><strong>{course.title}</strong></span></Link><div className={styles.modules}>{course.modules.map((module, index) => <details open={module.id === lesson.module.id} key={module.id}><summary><span>{String(index + 1).padStart(2, '0')}</span>{module.title}</summary><div>{module.lessons.map((item) => <Link aria-current={item.id === lesson.id ? 'page' : undefined} href={`/cursos/${course.id}/${item.id}`} key={item.id}><i />{item.title}</Link>)}</div></details>)}</div></div>
}

function slug(value: string) { return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') }

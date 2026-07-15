import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, BookMarked, FlaskConical, Layers3 } from 'lucide-react'
import { notFound } from 'next/navigation'
import { CourseSyllabus } from '@/components/course/CourseSyllabus'
import { courses, getCourse } from '@/content/catalog'
import styles from './page.module.css'

type Props = { params: Promise<{ courseSlug: string }> }

export const dynamicParams = false
export function generateStaticParams() { return courses.map((course) => ({ courseSlug: course.id })) }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { courseSlug } = await params
  const course = getCourse(courseSlug)
  return course ? { title: course.title, description: course.description } : {}
}

export default async function CoursePage({ params }: Props) {
  const { courseSlug } = await params
  const course = getCourse(courseSlug)
  if (!course) notFound()
  const firstLesson = course.lessons[0]
  const labCount = course.lessons.filter((lesson) => lesson.type === 'Laboratorio').length
  return (
    <main id="contenido">
      <section className={styles.hero}>
        <div className="shell">
          <Link className={styles.back} href="/cursos">Cursos / <span>{course.title}</span></Link>
          <div className={styles.heroGrid} data-node-hero>
            <div><p className="eyebrow">{course.code ?? 'Ruta académica'}</p><h1>{course.title}</h1><p className={styles.description}>{course.description}</p><Link className="button" href={`/cursos/${course.id}/${firstLesson.id}`}>Comenzar la ruta <ArrowRight size={19} /></Link></div>
            <aside><p className="eyebrow">Al finalizar podrás…</p><strong>{course.promise ?? firstLesson.blueprint?.outcomes?.[0] ?? 'Aplicar los conceptos en una práctica concreta.'}</strong><div className={styles.courseStats}><span><BookMarked />{course.lessons.length}<small>lecciones</small></span><span><Layers3 />{course.modules.length}<small>módulos</small></span><span><FlaskConical />{labCount}<small>laboratorios</small></span></div></aside>
          </div>
        </div>
      </section>
      <section className={`${styles.content} shell`}>
        <div className={styles.contentHead} data-node-reveal><div><p className="eyebrow">Syllabus</p><h2>Tu recorrido, capítulo por capítulo.</h2></div><details><summary>Requisitos y enfoque</summary><p>{course.audience ?? 'No necesitas experiencia avanzada. Lee las lecciones en orden si estás comenzando.'}</p></details></div>
        <CourseSyllabus course={course} />
      </section>
    </main>
  )
}

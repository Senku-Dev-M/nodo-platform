import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { LessonShell } from '@/components/lesson/LessonShell'
import { allLessons, getLesson } from '@/content/catalog'
import { lessonImports, type LessonImportKey } from '@/content/lesson-imports'

type Props = { params: Promise<{ courseSlug: string; lessonSlug: string }> }

export const dynamicParams = false
export function generateStaticParams() { return allLessons.map(({ course, lesson }) => ({ courseSlug: course.id, lessonSlug: lesson.id })) }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { courseSlug, lessonSlug } = await params
  const result = getLesson(courseSlug, lessonSlug)
  return result ? { title: result.lesson.title, description: result.lesson.subtitle } : {}
}

export default async function LessonPage({ params }: Props) {
  const { courseSlug, lessonSlug } = await params
  const result = getLesson(courseSlug, lessonSlug)
  const key = `${courseSlug}/${lessonSlug}` as LessonImportKey
  const loader = lessonImports[key]
  if (!result) notFound()
  if (!loader) notFound()
  const Content = (await loader()).default
  return <LessonShell course={result.course} lesson={result.lesson}><Content /></LessonShell>
}

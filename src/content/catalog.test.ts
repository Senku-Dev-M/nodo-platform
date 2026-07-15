import { describe, expect, it } from 'vitest'
import { allLessons, courses, getLessonNeighbors } from './catalog'
import { simulations } from './simulations'

describe('catálogo académico', () => {
  it('conserva las seis materias y sus 62 lecciones', () => {
    expect(courses).toHaveLength(6)
    expect(allLessons).toHaveLength(62)
  })

  it('mantiene slugs únicos y navegación válida', () => {
    const keys = allLessons.map(({ course, lesson }) => `${course.id}/${lesson.id}`)
    expect(new Set(keys).size).toBe(keys.length)
    for (const course of courses) {
      const first = course.lessons[0]
      const last = course.lessons.at(-1)!
      expect(getLessonNeighbors(course, first).previous).toBeUndefined()
      expect(getLessonNeighbors(course, last).next).toBeUndefined()
    }
  })

  it('registra 48 experiencias con alternativa textual', () => {
    expect(simulations).toHaveLength(48)
    expect(new Set(simulations.map(({ id }) => id)).size).toBe(48)
    expect(simulations.every(({ textualAlternative, steps }) => textualAlternative && steps.length > 0)).toBe(true)
  })

  it('normaliza teoría, guías y laboratorios sin lecciones vacías', () => {
    for (const { course, lesson } of allLessons) {
      const serialized = JSON.stringify(lesson.content)
      expect(serialized.length, `${course.id}/${lesson.id}`).toBeGreaterThan(120)
    }
    const nfs = allLessons.find(({ lesson }) => lesson.id === 'nfs-ubuntu')?.lesson
    expect(nfs?.content.steps).toHaveLength(14)
    const arduino = allLessons.find(({ lesson }) => lesson.id === 'intro-arduino')?.lesson
    expect(arduino?.content.sections).toHaveLength(5)
  })
})

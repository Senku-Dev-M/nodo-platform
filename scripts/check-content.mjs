import fs from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const courses = JSON.parse(await fs.readFile(path.join(root, 'src/content/legacy-courses.json'), 'utf8'))
const errors = []
const courseSlugs = new Set()
const lessonKeys = new Set()
let lessonCount = 0

for (const course of courses) {
  if (courseSlugs.has(course.id)) errors.push(`Curso duplicado: ${course.id}`)
  courseSlugs.add(course.id)
  for (const lesson of course.lessons) {
    lessonCount += 1
    const key = `${course.id}/${lesson.id}`
    if (lessonKeys.has(key)) errors.push(`Lección duplicada: ${key}`)
    lessonKeys.add(key)
    const mdxPath = path.join(root, 'src/content/courses', course.id, `${lesson.id}.mdx`)
    try { await fs.access(mdxPath) } catch { errors.push(`Falta MDX: ${key}`) }
  }
}

const registry = await fs.readFile(path.join(root, 'src/content/simulations.ts'), 'utf8')
const simCount = (registry.match(/\n  flow\('/g) ?? []).length + (registry.match(/\n  \{ id:/g) ?? []).length
if (courses.length !== 6) errors.push(`Se esperaban 6 cursos y hay ${courses.length}`)
if (lessonCount !== 62) errors.push(`Se esperaban 62 lecciones y hay ${lessonCount}`)
if (simCount !== 48) errors.push(`Se esperaban 48 experiencias y hay ${simCount}`)

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`Contenido válido: ${courses.length} cursos, ${lessonCount} lecciones y ${simCount} experiencias.`)

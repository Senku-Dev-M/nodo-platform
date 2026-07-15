import fs from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const source = JSON.parse(
  await fs.readFile(path.join(root, 'src/content/legacy-courses.json'), 'utf8'),
)
const contentRoot = path.join(root, 'src/content/courses')

await fs.rm(contentRoot, { recursive: true, force: true })
await fs.mkdir(contentRoot, { recursive: true })

const imports = []
for (const course of source) {
  const courseDir = path.join(contentRoot, course.id)
  await fs.mkdir(courseDir, { recursive: true })

  for (const lesson of course.lessons) {
    const outcome = lesson.blueprint?.outcomes?.[0] ?? lesson.content?.objectives?.[0] ?? lesson.subtitle ?? ''
    const metadata = {
      courseSlug: course.id,
      lessonSlug: lesson.id,
      title: lesson.title,
      description: lesson.subtitle ?? lesson.content?.intro?.replace(/<[^>]+>/g, '').slice(0, 180),
      type: lesson.type,
      difficulty: lesson.difficulty,
      duration: lesson.duration,
      outcome,
    }
    const mdx = `import { StructuredLesson } from '@/components/lesson/StructuredLesson'\n\nexport const lessonMetadata = ${JSON.stringify(metadata, null, 2)}\n\n<StructuredLesson courseSlug="${course.id}" lessonSlug="${lesson.id}" />\n`
    await fs.writeFile(path.join(courseDir, `${lesson.id}.mdx`), mdx)
    imports.push(`  '${course.id}/${lesson.id}': () => import('./courses/${course.id}/${lesson.id}.mdx'),`)
  }
}

const map = `export const lessonImports = {\n${imports.join('\n')}\n} as const\n\nexport type LessonImportKey = keyof typeof lessonImports\n`
await fs.writeFile(path.join(root, 'src/content/lesson-imports.ts'), map)
console.log(`Generadas ${imports.length} lecciones MDX en ${source.length} cursos.`)

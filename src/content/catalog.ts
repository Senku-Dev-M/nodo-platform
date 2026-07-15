import rawCourses from './legacy-courses.json'
import type { Course, LessonMetadata } from './types'

export const courses = (rawCourses as unknown as Course[]).map((course) => {
  const lessons = course.lessons.map((lesson) => normalizeLesson(course, lesson))
  const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]))
  return { ...course, lessons, modules: course.modules.map((module) => ({ ...module, lessons: module.lessons.map((lesson) => byId.get(lesson.id) ?? lesson) })) }
})

type LegacyLesson = LessonMetadata & {
  guide?: LessonMetadata['content']
  labData?: LessonMetadata['content']
  isArduinoLab?: boolean
}

function normalizeLesson(course: Course, lesson: LessonMetadata): LessonMetadata {
  const legacy = lesson as LegacyLesson
  const content = lesson.content ?? legacy.guide ?? legacy.labData ??
    (legacy.isArduinoLab ? getArduinoLabContent() : { intro: lesson.subtitle ?? course.description })
  return { ...lesson, content }
}

function getArduinoLabContent(): LessonMetadata['content'] {
  return {
  intro: 'Arduino conecta código con el mundo físico. En este laboratorio reconocerás la placa, construirás un circuito LED seguro y relacionarás cada instrucción del programa con un cambio observable en el hardware.',
  objectives: [
    'Reconocer la función del microcontrolador, los pines digitales, GND y la alimentación.',
    'Conectar un LED con resistencia respetando polaridad y límites eléctricos.',
    'Explicar el papel de setup(), loop(), pinMode() y digitalWrite().',
    'Diagnosticar errores básicos de conexión y de programación.',
  ],
  sections: [
    {
      type: 'calloutGroup',
      title: 'Antes de energizar el circuito',
      variant: 'warning',
      items: [
        { title: 'Usa una resistencia', text: 'Un LED conectado directamente puede consumir demasiada corriente y dañarse o afectar el pin del microcontrolador.' },
        { title: 'Comprueba la polaridad', text: 'El ánodo suele ser la pata larga y se conecta hacia el pin; el cátodo va hacia GND a través de la resistencia.' },
      ],
    },
    {
      type: 'checklist',
      title: 'Construcción paso a paso',
      ordered: true,
      items: [
        'Conecta GND de Arduino al riel negativo de la protoboard.',
        'Inserta el LED identificando ánodo y cátodo.',
        'Conecta una resistencia de 220 Ω o 330 Ω en serie con el LED.',
        'Conecta el ánodo al pin digital 13 y el cátodo, mediante la resistencia, a GND.',
        'Revisa el circuito antes de cargar el programa.',
      ],
    },
    {
      type: 'interactiveCode',
      title: 'Programa Blink explicado',
      desc: 'Alterna el pin 13 entre HIGH y LOW y observa cómo cambia el LED.',
      code: 'const int ledPin = 13;\n\nvoid setup() {\n  pinMode(ledPin, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(ledPin, HIGH);\n  delay(1000);\n  digitalWrite(ledPin, LOW);\n  delay(1000);\n}',
      output: ['LED encendido durante 1 segundo', 'LED apagado durante 1 segundo', 'El ciclo se repite'],
      explanations: [
        { line: 1, title: 'Pin del LED', what: 'Guarda el número del pin en una constante.' },
        { line: 4, title: 'Configurar salida', what: 'Indica que el pin enviará voltaje al circuito.' },
        { line: 8, title: 'Encender', what: 'HIGH lleva el pin a nivel lógico alto.' },
        { line: 10, title: 'Apagar', what: 'LOW devuelve el pin a nivel lógico bajo.' },
      ],
    },
    {
      type: 'exercise',
      title: 'Desafío: cambia el patrón',
      prompt: 'Modifica el programa para producir dos destellos rápidos y una pausa larga. Explica qué valores de delay elegiste y cómo se verá el resultado.',
      hints: ['Necesitas dos pares HIGH/LOW.', 'Usa retardos cortos dentro del doble destello y uno mayor al final.'],
      expectedOutput: 'Una solución posible usa 150 ms encendido, 150 ms apagado, repite una vez y espera 1000 ms antes del siguiente patrón.',
    },
    {
      type: 'quiz',
      title: 'Comprueba el circuito',
      questions: [
        { prompt: '¿Para qué sirve la resistencia en serie?', options: ['Limitar la corriente', 'Aumentar el voltaje', 'Guardar el programa'], answer: 0, explanation: 'La resistencia protege el LED y el pin limitando la corriente.' },
        { prompt: '¿Qué función se ejecuta repetidamente?', options: ['setup()', 'loop()', 'pinMode()'], answer: 1, explanation: 'setup() se ejecuta una vez; loop() repite el comportamiento.' },
      ],
    },
  ],
  conclusion: 'El circuito Blink es pequeño, pero reúne el ciclo completo de un sistema embebido: configurar hardware, emitir una señal desde código, observar el resultado físico y corregir conexiones o lógica cuando el comportamiento no coincide con lo esperado.',
  }
}

export const courseMap = new Map(courses.map((course) => [course.id, course]))

export const allLessons = courses.flatMap((course) =>
  course.lessons.map((lesson) => ({ course, lesson })),
)

export function getCourse(slug: string) {
  return courseMap.get(slug)
}

export function getLesson(courseSlug: string, lessonSlug: string) {
  const course = getCourse(courseSlug)
  if (!course) return undefined
  const lesson = course.lessons.find((candidate) => candidate.id === lessonSlug)
  return lesson ? { course, lesson } : undefined
}

export function getLessonNeighbors(course: Course, lesson: LessonMetadata) {
  const index = course.lessons.findIndex((candidate) => candidate.id === lesson.id)
  return {
    previous: index > 0 ? course.lessons[index - 1] : undefined,
    next: index < course.lessons.length - 1 ? course.lessons[index + 1] : undefined,
  }
}

export function firstOutcome(lesson: LessonMetadata) {
  return lesson.blueprint?.outcomes?.[0] ?? lesson.content.objectives?.[0] ?? lesson.subtitle
}

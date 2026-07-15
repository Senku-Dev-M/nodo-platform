export type LessonType = 'Teoría' | 'Laboratorio' | 'Guía' | string

export interface LessonSection {
  type?: string
  title?: string
  simType?: string
  [key: string]: unknown
}

export interface LessonMetadata {
  id: string
  title: string
  subtitle?: string
  type: LessonType
  difficulty?: string
  duration?: string
  tags: string[]
  learningFeatures?: string[]
  order: number
  module: Pick<Module, 'id' | 'index' | 'title' | 'desc'>
  blueprint?: {
    outcomes?: string[]
    problemContext?: string
    deliverable?: string
    practice?: string
    checkpoints?: string[]
    portfolioProof?: string
  }
  content: {
    intro?: string
    objectives?: string[]
    sections?: LessonSection[]
    conclusion?: string
    [key: string]: unknown
  }
  searchableText?: string
  hasSimulation?: boolean
  hasExercise?: boolean
  hasInteractiveCode?: boolean
}

export interface Module {
  id: string
  index: number
  title: string
  desc?: string
  lessons: LessonMetadata[]
}

export interface Course {
  id: string
  code?: string
  title: string
  description: string
  icon?: string
  level?: string
  audience?: string
  promise?: string
  topics?: string[]
  accent?: string
  lessons: LessonMetadata[]
  modules: Module[]
  stats?: Record<string, number>
}

export interface SimulationDefinition {
  id: string
  title: string
  description: string
  category: 'redes' | 'software' | 'java' | 'dotnet' | 'qa' | 'laboratorio'
  mode: 'flow' | 'memory' | 'matrix' | 'pipeline' | 'lab' | 'types' | 'subnet'
  steps: Array<{
    label: string
    detail: string
    value?: string
  }>
  textualAlternative: string
}

import {
  Activity,
  AlertTriangle,
  BookOpen,
  Box,
  Briefcase,
  Calendar,
  Camera,
  CheckCircle2,
  CircleHelp,
  Code2,
  Copy,
  Cpu,
  Database,
  Eye,
  Filter,
  GitBranch,
  GitMerge,
  Globe2,
  Info,
  Layers3,
  Lightbulb,
  List,
  Monitor,
  Network,
  Package,
  RefreshCw,
  Scissors,
  Search,
  Server,
  Settings,
  Shield,
  Signal,
  Smartphone,
  Target,
  Terminal,
  ToggleRight,
  Type,
  Users,
  Wrench,
  XCircle,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import Image from 'next/image'
import { getLesson } from '@/content/catalog'
import { getSimulation } from '@/content/simulations'
import type { LessonSection } from '@/content/types'
import { CodeBlock } from './CodeBlock'
import { InteractiveCode } from './InteractiveCode'
import { Quiz } from './Quiz'
import { SimulationShell } from '@/components/simulations/SimulationShell'
import styles from './LessonContent.module.css'

export function StructuredLesson({ courseSlug, lessonSlug }: { courseSlug: string; lessonSlug: string }) {
  const result = getLesson(courseSlug, lessonSlug)
  if (!result) return null
  const { lesson } = result
  const content = lesson.content
  const namedBlocks = Object.entries(content).filter(([key]) => !['intro', 'objectives', 'sections', 'conclusion'].includes(key))
  const simulationIds = collectSimulationIds(content)
  if (lesson.id === 'csharp-type-system') simulationIds.push('csharp-types-explorer')
  if (lesson.id === 'subneteo-vlsm-flsm') simulationIds.push('subnet-visualizer')
  if (lesson.id === 'intro-arduino') simulationIds.push('arduino-lab')
  if (lesson.id === 'packet-tracer-lan') simulationIds.push('packet-tracer-lab')
  const uniqueSimulations = [...new Set(simulationIds)].map(getSimulation).filter(Boolean)

  return (
    <article className={styles.article}>
      {content.intro && <div className={styles.intro} data-node-reveal dangerouslySetInnerHTML={{ __html: paragraphs(content.intro) }} />}
      {content.objectives?.length ? <details className={styles.outcomes} data-node-reveal><summary><Target size={18} /> Objetivos de esta lección</summary><ul>{content.objectives.map((item) => <li key={item}>{item}</li>)}</ul></details> : null}
      {namedBlocks.map(([key, value], index) => <DataBlock name={humanize(key)} value={value} index={index} key={key} />)}
      {(content.sections ?? []).map((section, index) => <Section section={section} index={index} key={`${section.type}-${section.title}-${index}`} />)}
      {uniqueSimulations.map((simulation) => simulation && <SimulationShell definition={simulation} key={simulation.id} />)}
      {content.conclusion && <section className={styles.conclusion} data-node-reveal><span>Cierre</span><h2>Qué debes llevarte</h2><div dangerouslySetInnerHTML={{ __html: paragraphs(content.conclusion) }} /></section>}
    </article>
  )
}

function Section({ section, index }: { section: LessonSection; index: number }) {
  const title = asString(section.title) || `Sección ${index + 1}`
  const id = slug(title)
  if (section.type === 'interactiveCode' && typeof section.code === 'string') return <InteractiveCode title={title} desc={asString(section.desc)} code={section.code} output={section.output} explanations={section.explanations as never} />
  if (section.type === 'quiz' && Array.isArray(section.questions)) return <Quiz title={title} questions={section.questions as never} />
  if (section.type === 'comparisonTable') return <TableSection id={id} section={section} />
  if (section.type === 'exercise') return <Exercise id={id} section={section} />
  if (section.type === 'accordion') return <Accordion id={id} section={section} />
  if (section.type === 'calloutGroup') return <CalloutGroup id={id} section={section} />

  return <section className={styles.section} id={id} data-node-reveal><div className={styles.sectionLabel}>{section.type === 'process' ? 'Proceso' : 'Concepto'}</div><h2>{title}</h2>{renderKnownFields(section, ['type', 'title', 'simType'])}</section>
}

function DataBlock({ name, value, index }: { name: string; value: unknown; index: number }) {
  if (value == null || value === '' || (Array.isArray(value) && value.length === 0)) return null
  return <section className={styles.section} id={slug(name)} data-node-reveal><div className={styles.sectionLabel}>Fundamento {String(index + 1).padStart(2, '0')}</div><h2>{name}</h2>{renderValue(value)}</section>
}

function TableSection({ id, section }: { id: string; section: LessonSection }) {
  const headers = toArray(section.headers).map(asString)
  const rows = toArray(section.rows).filter(Array.isArray) as unknown[][]
  return <section className={styles.section} id={id} data-node-reveal><div className={styles.sectionLabel}>Comparación</div><h2>{asString(section.title)}</h2><div className={styles.tableWrap}><table><thead><tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{rows.map((row, index) => <tr key={index}>{row.map((cell, cellIndex) => <td key={cellIndex}>{asString(cell)}</td>)}</tr>)}</tbody></table></div></section>
}

function Exercise({ id, section }: { id: string; section: LessonSection }) {
  return <section className={styles.exercise} id={id} data-node-reveal><header><span>Práctica guiada</span><h2>{asString(section.title)}</h2></header>{section.prompt != null && <div className={styles.prompt} dangerouslySetInnerHTML={{ __html: paragraphs(asString(section.prompt)) }} />}{section.hints != null && <details><summary><Lightbulb size={17} /> Ver pistas</summary>{renderValue(section.hints)}</details>}{(section.expectedOutput != null || section.solution != null) && <details><summary><CheckCircle2 size={17} /> Revisar solución</summary>{renderValue(section.expectedOutput ?? section.solution)}</details>}{section.reflection != null && <p className={styles.reflection}>{asString(section.reflection)}</p>}</section>
}

function Accordion({ id, section }: { id: string; section: LessonSection }) {
  return <section className={styles.section} id={id} data-node-reveal><div className={styles.sectionLabel}>Profundiza</div><h2>{asString(section.title)}</h2><div className={styles.accordion}>{toArray(section.items).map((item, index) => { const object = isRecord(item) ? item : { title: `Detalle ${index + 1}`, text: item }; return <details key={index}><summary>{asString(object.title) || `Detalle ${index + 1}`}</summary>{renderKnownFields(object, ['title'])}</details> })}</div></section>
}

function CalloutGroup({ id, section }: { id: string; section: LessonSection }) {
  const variant = asString(section.variant)
  const Icon = variant === 'error' ? AlertTriangle : variant === 'warning' ? AlertTriangle : variant === 'info' ? Info : Lightbulb
  return <aside className={`${styles.callout} ${styles[variant] ?? ''}`} id={id} data-node-reveal><header><Icon aria-hidden /><h2>{asString(section.title)}</h2></header><div>{toArray(section.items).map((item, index) => { const object = isRecord(item) ? item : { text: item }; return <article key={index}><strong>{asString(object.title)}</strong><div dangerouslySetInnerHTML={{ __html: paragraphs(asString(object.text ?? object.content ?? item)) }} /></article> })}</div></aside>
}

function renderKnownFields(object: Record<string, unknown>, omitted: string[]) {
  const technicalFields = ['simType', 'simLayout', 'simulationLink', 'imageAlt', 'language', 'id', 'type', 'icon']
  const codeFields = ['command', 'cmd', 'code', 'codeblock']
  return <>{Object.entries(object).filter(([key]) => !omitted.includes(key) && !technicalFields.includes(key)).map(([key, value]) => value == null || value === '' ? null : <div className={styles.field} key={key}>{key !== 'content' && key !== 'desc' && key !== 'image' && key !== 'features' && !codeFields.includes(key) && <h3>{humanize(key)}</h3>}{key === 'image' && typeof value === 'string' ? <Image className={styles.courseImage} src={value} width={1400} height={900} alt={asString(object.imageAlt) || 'Material visual de la lección'} /> : codeFields.includes(key) && typeof value === 'string' ? <CodeBlock code={value} language="bash" title="Terminal" /> : renderValue(value)}</div>)}</>
}

function renderValue(value: unknown): React.ReactNode {
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') return <div dangerouslySetInnerHTML={{ __html: paragraphs(String(value)) }} />
  if (Array.isArray(value)) {
    if (value.every((item) => typeof item !== 'object')) return <ul className={styles.list}>{value.map((item, index) => <li key={index}>{asString(item)}</li>)}</ul>
    return <div className={styles.cards}>{value.map((item, index) => {
      if (!isRecord(item)) return null
      const icon = asString(item.icon)
      const title = asString(item.title ?? item.name)
      return <article key={index}>
        <div className={styles.cardTop}><span>{String(index + 1).padStart(2, '0')}</span>{icon && <ContentIcon name={icon} />}</div>
        {title && <h3 className={styles.cardTitle}>{title}</h3>}
        {renderKnownFields(item, ['icon', 'title', 'name'])}
      </article>
    })}</div>
  }
  if (isRecord(value)) return <div className={styles.cards}>{Object.entries(value).map(([key, item]) => <article key={key}><h3>{humanize(key)}</h3>{renderValue(item)}</article>)}</div>
  return null
}

function collectSimulationIds(value: unknown, result: string[] = []) {
  if (Array.isArray(value)) value.forEach((item) => collectSimulationIds(item, result))
  else if (isRecord(value)) Object.entries(value).forEach(([key, item]) => { if ((key === 'simType' || key === 'simulationLink') && typeof item === 'string') result.push(item); else collectSimulationIds(item, result) })
  return result
}

function isRecord(value: unknown): value is Record<string, unknown> { return typeof value === 'object' && value !== null && !Array.isArray(value) }
function toArray(value: unknown): unknown[] { return Array.isArray(value) ? value : value == null ? [] : [value] }
function asString(value: unknown) { return typeof value === 'string' || typeof value === 'number' ? String(value) : '' }
function ContentIcon({ name }: { name: string }) {
  const Icon = ICONS[normalizeIconName(name)] ?? CircleHelp
  return <span className={styles.contentIcon} title={humanize(name)}><Icon aria-hidden /></span>
}
function normalizeIconName(value: string) { return value.toLowerCase().replace(/[-_\s]/g, '') }
function paragraphs(value: string) { return value.split(/\n\s*\n/).map((part) => `<p>${part.replace(/\n/g, '<br />')}</p>`).join('') }
function slug(value: string) { return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') }
function humanize(value: string) { const labels: Record<string,string> = { models: 'Modelos y conceptos', dhcpProcess: 'El proceso DORA', dhcpConfig: 'Configuración que entrega DHCP', guide: 'Guía paso a paso', overview: 'Panorama general', code: 'Código', output: 'Resultado', examples: 'Ejemplos', pros: 'Ventajas', cons: 'Límites y riesgos', steps: 'Pasos', observe: 'Qué observar', items: 'Puntos clave', whatIs: 'Qué es', howWorks: 'Cómo funciona' }; return labels[value] ?? value.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, (letter) => letter.toUpperCase()) }

const ICONS: Record<string, LucideIcon> = {
  activity: Activity,
  alerttriangle: AlertTriangle,
  book: BookOpen,
  box: Box,
  briefcase: Briefcase,
  calendar: Calendar,
  camera: Camera,
  checkcircle: CheckCircle2,
  code: Code2,
  copy: Copy,
  cpu: Cpu,
  database: Database,
  eye: Eye,
  filter: Filter,
  gitbranch: GitBranch,
  gitmerge: GitMerge,
  globe: Globe2,
  helpcircle: CircleHelp,
  layers: Layers3,
  lightbulb: Lightbulb,
  list: List,
  monitor: Monitor,
  network: Network,
  package: Package,
  refreshcw: RefreshCw,
  scissors: Scissors,
  search: Search,
  server: Server,
  settings: Settings,
  shield: Shield,
  signal: Signal,
  smartphone: Smartphone,
  target: Target,
  terminal: Terminal,
  toggleright: ToggleRight,
  tool: Wrench,
  type: Type,
  users: Users,
  xcircle: XCircle,
  zap: Zap,
}

'use client'

import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import { useState } from 'react'
import styles from './LessonContent.module.css'

type Question = { prompt: string; options: string[]; answer: number; explanation?: string }

export function Quiz({ title, questions }: { title?: string; questions: Question[] }) {
  const [answers, setAnswers] = useState<Record<number, number>>({})
  return <section className={styles.quiz} id={slug(title ?? 'repaso')}><header><span>Checkpoint</span><h2>{title ?? 'Comprueba lo aprendido'}</h2></header>{questions.map((question, qIndex) => {
    const selected = answers[qIndex]
    const done = selected !== undefined
    const correct = selected === question.answer
    return <fieldset key={question.prompt}><legend>{qIndex + 1}. {question.prompt}</legend>{question.options.map((option, oIndex) => <button type="button" disabled={done} onClick={() => setAnswers((current) => ({ ...current, [qIndex]: oIndex }))} className={done && oIndex === question.answer ? styles.correct : done && oIndex === selected ? styles.incorrect : ''} key={option}>{option}{done && oIndex === question.answer && <CheckCircle2 size={18} />}{done && oIndex === selected && !correct && <XCircle size={18} />}</button>)}{done && <p className={correct ? styles.feedbackGood : styles.feedbackBad}>{question.explanation ?? (correct ? 'Correcto.' : 'Revisa el concepto y vuelve a intentarlo.')}</p>}</fieldset>
  })}<button className={styles.resetQuiz} type="button" onClick={() => setAnswers({})}><RotateCcw size={16} /> Reiniciar repaso</button></section>
}

function slug(value: string) { return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') }

import Link from 'next/link'
import { ArrowDownRight, ArrowRight, BookOpenCheck, FlaskConical, Search } from 'lucide-react'
import { CourseIndex } from '@/components/catalog/CourseIndex'
import { courses } from '@/content/catalog'
import styles from './page.module.css'

export default function Home() {
  return (
    <main id="contenido">
      <section className={styles.hero}>
        <div className={`${styles.heroInner} shell`}>
          <div className={styles.heroCopy}>
            <p className="eyebrow" data-node-hero>Plataforma abierta · 06 rutas · ES</p>
            <h1 data-node-hero>Conecta<br /><span>lo que</span><br />aprendes.</h1>
            <p className={styles.lead} data-node-hero>NODO transforma teoría dispersa en una red de conceptos, decisiones y práctica que realmente puedes explicar.</p>
            <div className={styles.actions} data-node-hero>
              <Link className="button" href="/cursos">Entrar a las rutas <ArrowRight size={19} /></Link>
              <Link className="button secondary" href="/buscar"><Search size={18} /> Encontrar un nodo</Link>
            </div>
          </div>

          <div className={styles.map} data-node-hero aria-label="Mapa del método NODO">
            <div className={styles.mapLabel}>MÉTODO / NODO</div>
            <svg viewBox="0 0 560 480" role="img" aria-label="Conceptos conectados con práctica y criterio">
              <path data-node-path className={styles.path} d="M86 92 L272 78 L451 166 L356 360 L137 382 L86 92 M272 78 L356 360 M451 166 L137 382" />
              <circle data-node-point cx="86" cy="92" r="13" />
              <circle data-node-point cx="272" cy="78" r="20" />
              <circle data-node-point cx="451" cy="166" r="13" />
              <circle data-node-point cx="356" cy="360" r="20" />
              <circle data-node-point cx="137" cy="382" r="13" />
            </svg>
            <span className={`${styles.nodeLabel} ${styles.one}`}>01 / Concepto</span>
            <span className={`${styles.nodeLabel} ${styles.two}`}>02 / Código</span>
            <span className={`${styles.nodeLabel} ${styles.three}`}>03 / Criterio</span>
            <span className={`${styles.nodeLabel} ${styles.four}`}>04 / Práctica</span>
            <div className={styles.mapStamp}>NO MEMORICES<br /><strong>CONECTA</strong></div>
          </div>
        </div>

        <div className={styles.marquee} aria-hidden>
          <div>PROGRAMACIÓN <i /> REDES <i /> CALIDAD <i /> SOFTWARE <i /> ROBÓTICA <i /> 62 LECCIONES <i /> 48 EXPERIENCIAS <i /></div>
        </div>

        <div className={`${styles.stats} shell`} data-node-stagger>
          <div><BookOpenCheck aria-hidden /><strong>06</strong><span>rutas conectadas</span></div>
          <div><strong>62</strong><span>lecciones públicas</span></div>
          <div><FlaskConical aria-hidden /><strong>48</strong><span>experiencias activas</span></div>
          <Link href="/cursos">Ver índice completo <ArrowDownRight /></Link>
        </div>
      </section>

      <section className={`${styles.courses} shell`} data-node-reveal>
        <div className={styles.sectionNumber}>01 — MAPA DE RUTAS</div>
        <div className="section-heading"><p className="eyebrow">Elige el siguiente punto</p><h2>Empieza en un nodo.<br />Termina viendo el sistema.</h2><p>Puedes seguir cada ruta en orden o entrar directo al concepto que necesitas. El contenido profundo vive dentro; el índice se mantiene claro.</p></div>
        <CourseIndex courses={courses} limit={6} />
      </section>

      <section className={`${styles.method} shell`} data-node-reveal>
        <div className={styles.sectionNumber}>02 — CÓMO FUNCIONA</div>
        <div className={styles.methodIntro}><p className="eyebrow">No es una biblioteca pasiva</p><h2>El aprendizaje deja huellas visibles.</h2></div>
        <div className={styles.methodGrid} data-node-stagger>
          <article><span>01</span><ArrowDownRight /><h3>Ubica</h3><p>Primero entiendes dónde vive el concepto y qué problema resuelve.</p></article>
          <article><span>02</span><ArrowDownRight /><h3>Conecta</h3><p>Lo relacionas con código, decisiones y otros conceptos de la ruta.</p></article>
          <article><span>03</span><ArrowDownRight /><h3>Prueba</h3><p>Manipulas estados, respondes y verificas un resultado observable.</p></article>
        </div>
      </section>
    </main>
  )
}

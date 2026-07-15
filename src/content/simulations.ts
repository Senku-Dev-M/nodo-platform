import type { SimulationDefinition } from './types'

const flow = (id: string, title: string, category: SimulationDefinition['category'], labels: string[], description: string): SimulationDefinition => ({
  id,
  title,
  category,
  description,
  mode: 'flow',
  steps: labels.map((label, index) => ({ label, detail: `Paso ${index + 1}: observa cómo ${label.toLowerCase()} transforma el estado del sistema.` })),
  textualAlternative: `${title}. Secuencia: ${labels.join(' → ')}.`,
})

export const simulations: SimulationDefinition[] = [
  flow('client-server', 'Petición cliente–servidor', 'redes', ['Cliente solicita', 'Servidor procesa', 'Servidor responde'], 'Sigue una solicitud desde el cliente hasta la respuesta.'),
  flow('p2p', 'Comunicación entre pares', 'redes', ['Par A publica', 'Par B descubre', 'Ambos intercambian'], 'Compara el intercambio directo entre nodos equivalentes.'),
  flow('dhcp', 'Negociación DHCP', 'redes', ['Discover', 'Offer', 'Request', 'Acknowledge'], 'Recorre DORA y observa cuándo aparece una dirección utilizable.'),
  flow('icmp', 'Diagnóstico con ICMP', 'redes', ['Echo request', 'Tránsito', 'Echo reply'], 'Visualiza el viaje de un ping y su tiempo de ida y vuelta.'),
  flow('dns', 'Resolución DNS', 'redes', ['Consulta local', 'Servidor recursivo', 'Respuesta IP'], 'Convierte un nombre legible en una dirección IP.'),
  flow('tcp-http', 'De TCP a HTTP', 'redes', ['SYN', 'SYN-ACK', 'ACK', 'GET', '200 OK'], 'Relaciona la conexión TCP con el intercambio HTTP.'),
  flow('hybrid-layers', 'Capas de una comunicación', 'redes', ['Aplicación', 'Transporte', 'Internet', 'Acceso'], 'Observa cómo los datos se encapsulan por capas.'),
  flow('hybrid-web-request', 'Viaje de una petición web', 'redes', ['URL', 'DNS', 'TCP', 'HTTP', 'Render'], 'Une los protocolos que participan al abrir una página.'),

  flow('sdlc', 'Ciclo de vida del software', 'software', ['Descubrir', 'Diseñar', 'Construir', 'Verificar', 'Operar'], 'Relaciona cada fase con una evidencia concreta.'),
  flow('git-flow', 'Flujo colaborativo con Git', 'software', ['Rama', 'Commit', 'Revisión', 'Merge'], 'Sigue un cambio desde su rama hasta la integración.'),
  flow('scrum-flow', 'Ciclo corto de Scrum', 'software', ['Backlog', 'Sprint', 'Review', 'Retro'], 'Observa cómo un incremento recibe retroalimentación.'),
  flow('scrum-board', 'Tablero de trabajo', 'software', ['Por hacer', 'En curso', 'En revisión', 'Terminado'], 'Mueve una unidad de trabajo por su flujo visible.'),

  flow('java-compile', 'Compilación de Java', 'java', ['Código .java', 'javac', 'Bytecode', 'JVM'], 'Distingue compilación de ejecución.'),
  flow('java-memory', 'Variables en memoria', 'java', ['Declarar', 'Reservar', 'Asignar', 'Leer'], 'Relaciona variables, valores y memoria.'),
  flow('java-references', 'Objetos y referencias', 'java', ['Crear objeto', 'Guardar referencia', 'Compartir referencia'], 'Comprueba por qué dos variables pueden apuntar al mismo objeto.'),
  flow('java-cond-flow', 'Decisiones condicionales', 'java', ['Evaluar', 'Elegir rama', 'Continuar'], 'Cambia una condición y observa la rama tomada.'),
  flow('java-loop', 'Ciclo controlado', 'java', ['Inicializar', 'Evaluar', 'Ejecutar', 'Actualizar'], 'Recorre el ciclo de vida de un bucle.'),
  flow('java-foreach', 'Recorrido foreach', 'java', ['Colección', 'Elemento actual', 'Cuerpo', 'Siguiente'], 'Observa una iteración sin administrar índices.'),
  flow('java-array-memory', 'Arreglo en memoria', 'java', ['Reservar bloque', 'Índice 0', 'Índice 1', 'Índice n'], 'Relaciona índices válidos con posiciones contiguas.'),
  flow('java-array-iterate', 'Recorrido de un arreglo', 'java', ['i = 0', 'Leer valor', 'Incrementar i', 'Finalizar'], 'Sigue el índice y el valor actual.'),
  flow('java-matrix', 'Matriz por filas y columnas', 'java', ['Fila', 'Columna', 'Celda', 'Siguiente'], 'Explora el doble recorrido de una matriz.'),
  flow('java-deskcheck', 'Prueba de escritorio', 'java', ['Instrucción', 'Variables', 'Salida', 'Siguiente línea'], 'Ejecuta mentalmente un algoritmo con una tabla de trazas.'),
  flow('java-method-flow', 'Llamada a un método', 'java', ['Argumentos', 'Parámetros', 'Cuerpo', 'Retorno'], 'Sigue el control al invocar y retornar.'),
  flow('java-method-signature', 'Firma de un método', 'java', ['Nombre', 'Parámetros', 'Tipos', 'Sobrecarga'], 'Compara firmas válidas y ambiguas.'),
  flow('java-oop-pillars', 'Pilares de POO', 'java', ['Encapsular', 'Abstraer', 'Heredar', 'Polimorfismo'], 'Relaciona cada pilar con una decisión de diseño.'),
  flow('java-scope', 'Alcance de variables', 'java', ['Bloque externo', 'Bloque interno', 'Salida'], 'Identifica dónde existe cada nombre.'),
  flow('java-param-pass', 'Paso de parámetros', 'java', ['Copiar valor', 'Ejecutar método', 'Observar original'], 'Distingue el valor pasado del estado del objeto referido.'),
  flow('java-command-line', 'Argumentos de consola', 'java', ['Terminal', 'args[]', 'Validación', 'Programa'], 'Sigue los argumentos desde la terminal al programa.'),

  flow('dotnet-pipeline', 'Ejecución en .NET', 'dotnet', ['C#', 'IL', 'CLR/JIT', 'Máquina'], 'Distingue compilación, IL y ejecución administrada.'),
  flow('csharp-memory', 'Tipos de valor y referencia', 'dotnet', ['Declarar', 'Asignar', 'Copiar', 'Mutar'], 'Compara qué se copia en cada categoría.'),
  flow('csharp-events', 'Flujo de eventos', 'dotnet', ['Publicador', 'Evento', 'Suscriptor', 'Manejador'], 'Observa el desacoplamiento entre emisor y receptor.'),
  flow('csharp-mvvm', 'Binding en MVVM', 'dotnet', ['Vista', 'Binding', 'ViewModel', 'Notificación'], 'Sigue un cambio de estado hasta la interfaz.'),
  flow('avalonia-layouts', 'Elección de layout', 'dotnet', ['Contenido', 'Regla', 'Medición', 'Posición'], 'Compara StackPanel, Grid y Canvas.'),
  flow('csharp-linq', 'Pipeline LINQ', 'dotnet', ['Fuente', 'Where', 'Select', 'Resultado'], 'Comprueba la transformación paso a paso.'),
  flow('csharp-thread-safety', 'Acceso concurrente seguro', 'dotnet', ['Hilo A', 'Sección crítica', 'Hilo B', 'Estado consistente'], 'Visualiza una condición de carrera y su protección.'),
  flow('csharp-streams', 'Pipeline de streams', 'dotnet', ['Origen', 'Stream', 'Reader/Writer', 'Destino'], 'Relaciona bytes, adaptadores y recursos.'),

  flow('qa-tour-based', 'Tours de exploración', 'qa', ['Elegir tour', 'Explorar', 'Registrar', 'Debrief'], 'Guía una exploración con propósito.'),
  flow('qa-session-charter', 'Charter de sesión', 'qa', ['Objetivo', 'Alcance', 'Tiempo', 'Evidencia'], 'Construye una misión de prueba acotada.'),
  flow('qa-risk-matrix', 'Matriz de riesgo', 'qa', ['Probabilidad', 'Impacto', 'Prioridad', 'Acción'], 'Prioriza pruebas según exposición.'),
  flow('qa-fault-tolerance', 'Tolerancia a fallos', 'qa', ['Fallo', 'Detección', 'Recuperación', 'Servicio'], 'Observa cómo el sistema degrada y se recupera.'),
  flow('qa-equivalence', 'Particiones de equivalencia', 'qa', ['Dominio', 'Particiones', 'Representante', 'Cobertura'], 'Reduce casos sin perder clases de comportamiento.'),
  flow('qa-boundary-values', 'Valores límite', 'qa', ['Límite inferior', 'Adyacente', 'Límite superior', 'Fuera'], 'Compara datos en los bordes del dominio.'),
  flow('qa-pairwise', 'Cobertura por pares', 'qa', ['Factores', 'Valores', 'Pares', 'Casos mínimos'], 'Observa cómo cubrir interacciones de dos factores.'),
  flow('qa-bug-triage', 'Triage de defectos', 'qa', ['Reportar', 'Reproducir', 'Priorizar', 'Asignar'], 'Sigue un defecto hasta una decisión accionable.'),

  { id: 'arduino-lab', title: 'Laboratorio de Arduino', description: 'Configura entradas, salidas y ejecuta un circuito virtual.', category: 'laboratorio', mode: 'lab', steps: [{ label: 'Placa', detail: 'Selecciona el pin digital y reconoce su función.' }, { label: 'Circuito', detail: 'Conecta resistencia y LED respetando polaridad.' }, { label: 'Programa', detail: 'Alterna la salida y observa el resultado.' }], textualAlternative: 'Conecta un LED mediante una resistencia a un pin digital y alterna HIGH/LOW.' },
  { id: 'packet-tracer-lab', title: 'Laboratorio Packet Tracer', description: 'Construye una LAN y verifica su conectividad.', category: 'laboratorio', mode: 'lab', steps: [{ label: 'Topología', detail: 'Conecta equipos al switch.' }, { label: 'Direcciones', detail: 'Asigna IP y máscara compatibles.' }, { label: 'Prueba', detail: 'Envía ICMP y revisa el resultado.' }], textualAlternative: 'Dos hosts conectados a un switch, en la misma subred, intercambian echo request y echo reply.' },
  { id: 'csharp-types-explorer', title: 'Explorador de tipos C#', description: 'Compara rangos, precisión, nullabilidad y conversiones.', category: 'dotnet', mode: 'types', steps: [{ label: 'int', detail: 'Entero con signo de 32 bits.', value: '42' }, { label: 'double', detail: 'Punto flotante de doble precisión.', value: '3.14' }, { label: 'decimal', detail: 'Precisión decimal adecuada para dinero.', value: '19.99m' }, { label: 'bool', detail: 'Valor lógico verdadero o falso.', value: 'true' }, { label: 'string', detail: 'Secuencia de caracteres; tipo de referencia.', value: '"Hola"' }], textualAlternative: 'Tabla interactiva de int, double, decimal, bool y string con ejemplos y reglas de conversión.' },
  { id: 'subnet-visualizer', title: 'Calculadora visual de subneteo', description: 'Cambia el prefijo CIDR y observa red, hosts y broadcast.', category: 'redes', mode: 'subnet', steps: [{ label: '/24', detail: '254 hosts útiles; salto 256.' }, { label: '/25', detail: '126 hosts útiles; salto 128.' }, { label: '/26', detail: '62 hosts útiles; salto 64.' }, { label: '/27', detail: '30 hosts útiles; salto 32.' }], textualAlternative: 'Para un prefijo /n quedan 32-n bits de host; hosts útiles = 2^(32-n)-2.' },
]

export const simulationMap = new Map(simulations.map((simulation) => [simulation.id, simulation]))

export function getSimulation(id: string) {
  return simulationMap.get(id)
}


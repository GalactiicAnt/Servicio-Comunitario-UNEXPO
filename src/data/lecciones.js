export const PUNTAJE_MINIMO_DESBLOQUEO = 70;

export const LECCIONES = [
  {
    modulo: 'algoritmia',
    leccion_id: 'alg-01-arreglos',
    nivel: 1,
    titulo: 'Indexación en arreglos',
    descripcion: 'Cálculo de desplazamiento desde la dirección base.',
    xp: 20,
    requiere: null
  },
  {
    modulo: 'algoritmia',
    leccion_id: 'alg-02-complejidad',
    nivel: 2,
    titulo: 'Complejidad temporal (Big O)',
    descripcion: 'Comparación entre búsqueda lineal, binaria y ciclos anidados.',
    xp: 30,
    requiere: 'alg-01-arreglos'
  },
  {
    modulo: 'redes',
    leccion_id: 'red-01-subredes',
    nivel: 1,
    titulo: 'Máscaras y subredes IPv4',
    descripcion: 'Identificación de dirección de red y broadcast.',
    xp: 20,
    requiere: null
  },
  {
    modulo: 'redes',
    leccion_id: 'red-02-rutas',
    nivel: 2,
    titulo: 'Enrutamiento y coincidencia más larga',
    descripcion: 'Selección de ruta en tablas IPv4 (Longest Prefix Match).',
    xp: 30,
    requiere: 'red-01-subredes'
  },
  {
    modulo: 'sistemas',
    leccion_id: 'sis-01-relacional',
    nivel: 1,
    titulo: 'Claves primarias y foráneas',
    descripcion: 'Integridad referencial entre entidades.',
    xp: 20,
    requiere: null
  },
  {
    modulo: 'sistemas',
    leccion_id: 'sis-02-agregaciones',
    nivel: 2,
    titulo: 'Agrupaciones SQL y HAVING',
    descripcion: 'Resúmenes por categoría con GROUP BY, COUNT y filtros de grupo.',
    xp: 30,
    requiere: 'sis-01-relacional'
  }
];

export const PREGUNTAS_ALGORITMIA = [
  {
    tipo: 'opcion',
    titulo: '¿Qué índice corresponde al primer elemento en indexación base cero?',
    detalle: 'En arreglos contiguos como los de C++, el desplazamiento inicial es 0 bytes.',
    opciones: ['0', '1', '-1', '4'],
    correcta: '0',
    explicacion: 'El primer elemento está en la dirección base: base + (0 × tamaño).'
  },
  {
    tipo: 'numero',
    titulo: 'Calcula el desplazamiento en bytes',
    detalle: 'Un arreglo almacena enteros de 4 bytes. ¿Cuántos bytes hay desde el índice 0 hasta el índice 12?',
    correcta: 48,
    explicacion: 'Desplazamiento = índice × tamaño = 12 × 4 = 48 bytes.'
  },
  {
    tipo: 'ordenar',
    titulo: 'Arma la fórmula de dirección de memoria',
    detalle: 'Pulsa los bloques en orden para calcular la dirección del elemento en índice i.',
    bloques: ['base', '+', '(', 'i', '*', 'tamano', ')'],
    correcta: ['base', '+', '(', 'i', '*', 'tamano', ')'],
    explicacion: 'Primero se multiplica i por el tamaño del tipo de dato y luego se suma la dirección base.'
  }
];

export const PREGUNTAS_ALGORITMIA_2 = [
  {
    tipo: 'opcion',
    titulo: '¿Cuál es la complejidad temporal de la búsqueda binaria en el peor caso?',
    detalle: 'Requiere que el arreglo esté ordenado previamente para descartar la mitad en cada paso.',
    opciones: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    correcta: 'O(log n)',
    explicacion: 'Al dividir el rango de búsqueda entre 2 en cada iteración, el máximo de pasos crece como log₂(n).'
  },
  {
    tipo: 'numero',
    titulo: '¿Cuántas comparaciones como máximo hace una búsqueda binaria en 64 elementos?',
    detalle: 'Calcula el número de veces que puedes dividir 64 entre 2 hasta reducirlo a 1, sumando la comparación final.',
    correcta: 7,
    explicacion: '⌊log₂(64)⌋ + 1 = 6 + 1 = 7 comparaciones en el peor caso.'
  },
  {
    tipo: 'ordenar',
    titulo: 'Ordena las clases de complejidad de la más rápida a la más lenta',
    detalle: 'Pulsa los bloques en orden creciente para valores grandes de n.',
    bloques: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'],
    correcta: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'],
    explicacion: 'Constante crece menos que logarítmica, lineal, linealítmica y cuadrática.'
  }
];

export const PREGUNTAS_REDES = [
  {
    tipo: 'opcion',
    titulo: '¿Qué máscara decimal corresponde al prefijo CIDR /26?',
    detalle: 'Un prefijo /26 activa 26 bits en 1: tres octetos completos y 2 bits en el cuarto octeto.',
    opciones: ['255.255.255.128', '255.255.255.192', '255.255.255.224', '255.255.255.240'],
    correcta: '255.255.255.192',
    explicacion: 'En el cuarto octeto, 11000000 en binario equivale a 128 + 64 = 192.'
  },
  {
    tipo: 'numero',
    titulo: '¿Cuántas direcciones IP utilizables tiene una subred /26?',
    detalle: 'Quedan 6 bits para hosts (32 − 26 = 6). Descuenta la dirección de red y la de broadcast.',
    correcta: 62,
    explicacion: 'Una subred /26 tiene 2^6 = 64 direcciones totales; al restar red y broadcast quedan 62 utilizables.'
  },
  {
    tipo: 'ordenar',
    titulo: 'Ordena los octetos de la dirección de red de 192.168.10.75/26',
    detalle: 'Con salto de bloque de 64 (256 − 192), selecciona los 4 octetos en orden separados por punto.',
    bloques: ['192', '.', '168', '.', '10', '.', '64'],
    correcta: ['192', '.', '168', '.', '10', '.', '64'],
    explicacion: 'Los bloques /26 avanzan de 64 en 64 (0, 64, 128, 192); 75 cae dentro de 192.168.10.64.'
  },
  {
    tipo: 'opcion',
    titulo: '¿Cuál es la dirección de broadcast de la subred 192.168.10.64/26?',
    detalle: 'Es la última dirección del bloque, justo antes de que empiece la siguiente subred (.128).',
    opciones: ['192.168.10.63', '192.168.10.126', '192.168.10.127', '192.168.10.255'],
    correcta: '192.168.10.127',
    explicacion: 'El bloque va de .64 (red) a .127 (broadcast), con hosts válidos entre .65 y .126.'
  }
];

export const PREGUNTAS_REDES_2 = [
  {
    tipo: 'opcion',
    titulo: 'Si un paquete va a 10.20.5.34, ¿qué ruta elige el router?',
    detalle: 'Todas coinciden con el destino; aplica la regla de prefijo más largo (Longest Prefix Match).',
    opciones: ['0.0.0.0/0', '10.20.0.0/16', '10.20.5.0/24', '10.20.5.32/28'],
    correcta: '10.20.5.32/28',
    explicacion: 'El prefijo /28 coincide en 28 bits (rango .32 a .47), por lo que es más específico que /24, /16 y /0.'
  },
  {
    tipo: 'numero',
    titulo: '¿Cuántas subredes /26 caben dentro de una red /24?',
    detalle: 'Se toman prestados 2 bits adicionales de la porción de host (26 − 24 = 2).',
    correcta: 4,
    explicacion: 'Con 2 bits prestados se forman 2² = 4 subredes /26 de 64 direcciones cada una.'
  },
  {
    tipo: 'ordenar',
    titulo: 'Ordena los pasos del reenvío IPv4 en un router',
    detalle: 'Desde que llega la trama hasta que sale hacia el siguiente salto.',
    bloques: ['Desencapsular trama', 'Leer IP destino', 'Buscar prefijo más largo', 'Decrementar TTL', 'Reencapsular y enviar'],
    correcta: ['Desencapsular trama', 'Leer IP destino', 'Buscar prefijo más largo', 'Decrementar TTL', 'Reencapsular y enviar'],
    explicacion: 'El router extrae el paquete IP, consulta la tabla de rutas, reduce el TTL en 1 y arma la nueva trama de enlace.'
  }
];

export const PREGUNTAS_SISTEMAS = [
  {
    tipo: 'opcion',
    titulo: '¿Qué propiedad garantiza una clave primaria (PRIMARY KEY) en una tabla?',
    detalle: 'Sirve para identificar de forma inequívoca cada fila dentro de una entidad relacional.',
    opciones: [
      'Valores únicos y no nulos (NOT NULL)',
      'Valores repetidos permitidos si son numéricos',
      'Ordenamiento alfabético automático del texto',
      'Cifrado automático de la columna'
    ],
    correcta: 'Valores únicos y no nulos (NOT NULL)',
    explicacion: 'Una clave primaria combina unicidad y restricción NOT NULL para distinguir cada registro.'
  },
  {
    tipo: 'opcion',
    titulo: '¿Qué impide una clave foránea (FOREIGN KEY) con integridad referencial?',
    detalle: 'Imagina inscripciones(id, estudiante_id) referenciando a estudiantes(id).',
    opciones: [
      'Insertar una inscripción con un estudiante_id que no existe en estudiantes',
      'Consultar ambas tablas en una misma sentencia SELECT',
      'Que un estudiante tenga más de una inscripción',
      'Crear índices sobre la columna estudiante_id'
    ],
    correcta: 'Insertar una inscripción con un estudiante_id que no existe en estudiantes',
    explicacion: 'La clave foránea evita registros huérfanos exigiendo que el valor exista en la tabla referenciada.'
  },
  {
    tipo: 'ordenar',
    titulo: 'Arma la consulta SQL para listar los nombres de estudiantes activos',
    detalle: 'Pulsa los bloques en el orden sintáctico válido de PostgreSQL.',
    bloques: ['SELECT', 'nombre', 'FROM', 'estudiantes', 'WHERE', 'activo = true', ';'],
    correcta: ['SELECT', 'nombre', 'FROM', 'estudiantes', 'WHERE', 'activo = true', ';'],
    explicacion: 'En SQL se escribe primero la proyección (SELECT), luego el origen (FROM) y después el filtro (WHERE).'
  },
  {
    tipo: 'numero',
    titulo: '¿Cuántas filas devuelve un INNER JOIN con coincidencias exactas?',
    detalle: 'La tabla estudiantes tiene 4 filas (id: 1, 2, 3, 4) y la tabla entregas tiene 3 filas con estudiante_id: 1, 1 y 3. ¿Cuántas filas resultan al unir ambas tablas por id = estudiante_id?',
    correcta: 3,
    explicacion: 'El estudiante 1 aparece dos veces (una por cada entrega), el 3 aparece una vez, y 2 y 4 se excluyen por no tener coincidencias.'
  }
];

export const PREGUNTAS_SISTEMAS_2 = [
  {
    tipo: 'opcion',
    titulo: '¿Qué cláusula filtra grupos ya calculados por GROUP BY?',
    detalle: 'Por ejemplo, mostrar solo módulos con al menos 5 estudiantes activos.',
    opciones: ['WHERE', 'HAVING', 'DISTINCT', 'ORDER BY'],
    correcta: 'HAVING',
    explicacion: 'WHERE filtra filas individuales antes de agrupar; HAVING filtra los grupos resultantes tras aplicar agregaciones.'
  },
  {
    tipo: 'ordenar',
    titulo: 'Arma la consulta SQL para contar entregas por módulo con más de 2 registros',
    detalle: 'Pulsa las cláusulas en el orden sintáctico válido de PostgreSQL.',
    bloques: ['SELECT modulo, COUNT(*)', 'FROM progreso_lecciones', 'GROUP BY modulo', 'HAVING COUNT(*) > 2', ';'],
    correcta: ['SELECT modulo, COUNT(*)', 'FROM progreso_lecciones', 'GROUP BY modulo', 'HAVING COUNT(*) > 2', ';'],
    explicacion: 'El orden sintáctico es SELECT, FROM, GROUP BY y finalmente HAVING.'
  },
  {
    tipo: 'numero',
    titulo: '¿Cuántas filas devuelve GROUP BY modulo sobre 5 entregas repartidas en 2 módulos?',
    detalle: 'Tres entregas pertenecen a algoritmia y dos pertenecen a redes; sistemas no tiene filas.',
    correcta: 2,
    explicacion: 'GROUP BY genera exactamente una fila de salida por cada valor distinto presente en los datos filtrados.'
  }
];


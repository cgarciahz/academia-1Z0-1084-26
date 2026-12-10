export const GLOSSARY_TERMS = [
  {
    term: 'OCI',
    fullName: 'Oracle Cloud Infrastructure (La Nube de Oracle)',
    category: 'Bases OCI',
    emoji: '☁️',
    kidMeaning:
      'Es el conjunto gigante de computadoras superpoderosas de Oracle en internet donde puedes rentar servidores, bases de datos y servicios para que tus apps funcionen en todo el mundo.',
    analogy: 'Como un parque gigante de rentas donde en vez de comprar tu propia central eléctrica, solo conectas tus juguetes y usas la energía que necesitas.'
  },
  {
    term: 'OCID',
    fullName: 'Oracle Cloud Identifier (Identificador Único)',
    category: 'Bases OCI',
    emoji: '🪪',
    kidMeaning:
      'Es el número de cédula único e irrepetible que Oracle le pone automáticamente a cada cosa que creas (una función, un bucket, un clúster, una carpeta).',
    analogy: 'Como tu número de DNI o código de barras único: aunque dos cosas se llamen "mi-app", su OCID siempre es diferente.'
  },
  {
    term: 'Compartment',
    fullName: 'Compartimento (Carpeta lógica de OCI)',
    category: 'Bases OCI',
    emoji: '📁',
    kidMeaning:
      'Es una carpeta virtual dentro de OCI para agrupar tus proyectos ordenadamente y decidir qué personas o robots tienen permiso de entrar ahí.',
    analogy: 'Como las gavetas de tu escritorio: una gaveta para tareas, otra para juguetes y otra con llave para secretos.'
  },
  {
    term: 'VCN',
    fullName: 'Virtual Cloud Network (Red Privada Virtual en la Nube)',
    category: 'Bases OCI',
    emoji: '🗺️',
    kidMeaning:
      'Es tu propia ciudad privada dentro de la nube de Oracle, con calles (subnets), semáforos y puertas de entrada/salida que solo tú controlas.',
    analogy: 'Un vecindario cerrado con muro propio donde construyes las casas de tus aplicaciones.'
  },
  {
    term: 'NAT Gateway',
    fullName: 'Network Address Translation Gateway',
    category: 'Bases OCI',
    emoji: '🚪',
    kidMeaning:
      'Es una puerta de salida de UNA SOLA VÍA para subnets privadas: tus apps pueden salir a descargar cosas de internet, pero nadie de internet puede entrar a tocarlas.',
    analogy: 'Una puerta trasera con espejo mágico: tú puedes salir a comprar a la tienda, pero nadie de afuera puede entrar a tu cuarto.'
  },
  {
    term: 'Service Gateway',
    fullName: 'Puerta Privada a Servicios de OCI',
    category: 'Bases OCI',
    emoji: '🚇',
    kidMeaning:
      'Es un túnel privado dentro de Oracle para que tus apps en subnets privadas hablen con Object Storage, OCIR o Vault sin pasar nunca por internet público.',
    analogy: 'Un pasadizo secreto bajo tierra que conecta tu cuarto directo con la bodega de Oracle.'
  },
  {
    term: 'NSG',
    fullName: 'Network Security Group (Grupo de Seguridad de Red)',
    category: 'Seguridad',
    emoji: '🚧',
    kidMeaning:
      'Son reglas de firewall (qué tráfico puede entrar o salir) que se le ponen a recursos específicos (como una VM o un Pod individual), en lugar de a toda la subnet.',
    analogy: 'Un guardaespaldas personal solo para un invitado VIP, en vez de cerrar toda la calle.'
  },
  {
    term: 'IAM',
    fullName: 'Identity and Access Management (Identidad y Permisos)',
    category: 'Seguridad',
    emoji: '🛂',
    kidMeaning:
      'Es el sistema de seguridad de OCI que decide QUIÉN eres (autenticación) y QUÉ tienes permiso de hacer (autorización mediante Policies).',
    analogy: 'El guardia de la entrada de un club que revisa tu carnet y tu lista de salones permitidos.'
  },
  {
    term: 'Dynamic Group',
    fullName: 'Grupo Dinámico de Recursos',
    category: 'Seguridad',
    emoji: '🤖',
    kidMeaning:
      'Es un grupo automático para máquinas o servicios (como OCI Functions o VMs) usando una regla; así puedes darles permisos IAM sin ser usuarios humanos.',
    analogy: 'Un club automático: "Todo robot que lleve gorra azul pertenece al equipo de reparto".'
  },
  {
    term: 'Resource Principal',
    fullName: 'Identidad Propia de un Recurso OCI',
    category: 'Seguridad',
    emoji: '🔑',
    kidMeaning:
      'Permite que una OCI Function u otro recurso de OCI se autentique solito ante Vault u Object Storage sin escribir contraseñas ni llaves API en el código.',
    analogy: 'Un gafete mágico pegado al pecho del robot que las puertas reconocen sin pedir contraseña.'
  },
  {
    term: 'Workload Identity',
    fullName: 'OKE Workload Identity (Identidad por Pod)',
    category: 'Seguridad',
    emoji: '🎟️',
    kidMeaning:
      'Permite darle permisos IAM de OCI a UN solo Pod específico dentro de Kubernetes (OKE), sin compartir esos permisos con los demás Pods del mismo servidor.',
    analogy: 'Darle la llave del cofre solo a un niño del salón y no a todo el salón entero.'
  },
  {
    term: 'Stateless',
    fullName: 'Sin Estado Local',
    category: 'Bases OCI',
    emoji: '💨',
    kidMeaning:
      'Significa que tu app no guarda datos importantes en su propia memoria o disco local; si la apagas o creas 10 copias iguales, ninguna pierde información.',
    analogy: 'Un mesero que anota todos los pedidos en el pizarrón de la cocina y no en su cabeza.'
  },
  {
    term: 'CI/CD',
    fullName: 'Continuous Integration / Continuous Delivery',
    category: 'Bases OCI',
    emoji: '🏭',
    kidMeaning:
      'Es automatizar el armado, las pruebas (CI) y la publicación (CD) de tu código cada vez que haces cambios en Git.',
    analogy: 'Una fábrica automática de galletas: metes la masa y salen horneadas, revisadas y empacadas solas.'
  },
  {
    term: 'Docker',
    fullName: 'Plataforma de Contenedores',
    category: 'Contenedores',
    emoji: '🐳',
    kidMeaning:
      'Herramienta que empaqueta tu aplicación junto con todas sus librerías dentro de una cajita estándar llamada Contenedor para que corra igual en cualquier PC o nube.',
    analogy: 'Una lonchera sellada que ya trae tu comida, cubiertos y servilleta lista para abrir en cualquier mesa.'
  },
  {
    term: 'OCIR',
    fullName: 'Oracle Cloud Infrastructure Registry',
    category: 'Contenedores',
    emoji: '🏪',
    kidMeaning:
      'Es la biblioteca/almacén en la nube de Oracle donde guardas tus imágenes Docker (públicas o privadas) para que OKE o Functions las descarguen.',
    analogy: 'Un estante gigante con casilleros donde guardas todas tus loncheras Docker etiquetadas.'
  },
  {
    term: 'Auth Token',
    fullName: 'Token de Autenticación de Usuario OCI',
    category: 'Contenedores',
    emoji: '🗝️',
    kidMeaning:
      'Es una contraseña especial generada por Oracle que se usa en herramientas externas como `docker login` hacia OCIR (en lugar de tu contraseña normal de la consola).',
    analogy: 'Una llave copia especial solo para abrir tu casillero de Docker.'
  },
  {
    term: 'OKE',
    fullName: 'Oracle Kubernetes Engine',
    category: 'Contenedores',
    emoji: '🚢',
    kidMeaning:
      'Es el servicio gestionado de Kubernetes en OCI. Oracle maneja el cerebro (Control Plane) y tú despliegas, escalas y reparas tus contenedores automáticamente.',
    analogy: 'Un capitán de barco gigante que acomoda cientos de contenedores y reemplaza al instante cualquiera que se caiga.'
  },
  {
    term: 'Pod',
    fullName: 'Unidad Mínima de Kubernetes',
    category: 'Contenedores',
    emoji: '🫛',
    kidMeaning:
      'Es la cajita más pequeña que Kubernetes crea y maneja; normalmente contiene 1 contenedor corriendo tu aplicación.',
    analogy: 'Una vaina de chícharo que envuelve a tu contenedor para darle IP y espacio en Kubernetes.'
  },
  {
    term: 'VCN-Native',
    fullName: 'VCN-Native Pod Networking (CNI nativo de OCI)',
    category: 'Contenedores',
    emoji: '🛣️',
    kidMeaning:
      'Modo de red recomendado en OKE donde cada Pod recibe una IP real de tu VCN, permitiendo ponerle reglas NSG individuales sin red overlay.',
    analogy: 'Darle a cada niño su propio teléfono directo de la ciudad en vez de usar un intercomunicador interno.'
  },
  {
    term: 'Flannel',
    fullName: 'Flannel CNI Overlay Network',
    category: 'Contenedores',
    emoji: '🕸️',
    kidMeaning:
      'Modo de red tradicional en OKE que crea una red interna virtual encima de tus nodos para ahorrar IPs de VCN, pero no permite NSGs por Pod individual.',
    analogy: 'Extensiones telefónicas que solo existen dentro del edificio.'
  },
  {
    term: 'PVC',
    fullName: 'PersistentVolumeClaim (Solicitud de Disco Persistente)',
    category: 'Contenedores',
    emoji: '💾',
    kidMeaning:
      'Es el pedido que hace un Pod en Kubernetes para recibir un disco real (Block Volume o File Storage) donde sus archivos NO se borren al reiniciarse.',
    analogy: 'Un vale que entregas en la biblioteca para que te asignen un casillero fijo.'
  },
  {
    term: 'RWO',
    fullName: 'ReadWriteOnce (Lectura/Escritura para 1 solo nodo)',
    category: 'Contenedores',
    emoji: '📔',
    kidMeaning:
      'Modo de disco en Kubernetes donde solo un nodo/Pod puede escribir a la vez. En OKE corresponde a **OCI Block Volume**.',
    analogy: 'Tu diario secreto personal: solo tú escribes en él.'
  },
  {
    term: 'RWX',
    fullName: 'ReadWriteMany (Lectura/Escritura compartida por muchos)',
    category: 'Contenedores',
    emoji: '🧑‍🤝‍🧑',
    kidMeaning:
      'Modo de disco en Kubernetes donde muchos Pods en distintos nodos leen y escriben a la vez. En OKE corresponde a **OCI File Storage (FSS)**.',
    analogy: 'La pizarra gigante del salón donde muchos niños pueden dibujar al mismo tiempo.'
  },
  {
    term: 'FSS',
    fullName: 'OCI File Storage Service (Almacenamiento NFS Compartido)',
    category: 'Contenedores',
    emoji: '🗂️',
    kidMeaning:
      'Sistema de archivos compartido en la nube de Oracle. Es la opción obligatoria en OKE cuando varios Pods necesitan `ReadWriteMany` (RWX).',
    analogy: 'Una carpeta compartida en la mesa del centro a la que todos llegan al mismo tiempo.'
  },
  {
    term: 'HPA',
    fullName: 'Horizontal Pod Autoscaler',
    category: 'Contenedores',
    emoji: '📈',
    kidMeaning:
      'Robot de Kubernetes que crea automáticamente más copias (réplicas) de tus Pods cuando sube el uso de CPU, memoria o métricas.',
    analogy: 'Llamar a más meseros automáticamente cuando el restaurante se llena.'
  },
  {
    term: 'KEDA',
    fullName: 'Kubernetes Event-driven Autoscaling',
    category: 'Contenedores',
    emoji: '⚡',
    kidMeaning:
      'Herramienta para Kubernetes que escala tus Pods según la cantidad de mensajes esperando en OCI Streaming o Queue (¡y puede bajar hasta 0 Pods!).',
    analogy: 'Un detector en la fila de pedidos: si no hay pedidos, apaga las luces; si llegan 1,000, llama a 20 cocineros.'
  },
  {
    term: 'Cold Start',
    fullName: 'Arranque en Frío (Serverless)',
    category: 'Serverless',
    emoji: '🥶',
    kidMeaning:
      'Es la pequeña demora (1–3 segundos) que ocurre cuando invocas una OCI Function que estaba dormida y OCI tiene que despertar su contenedor por primera vez.',
    analogy: 'Esperar a que se caliente el horno antes de meter la primera pizza.'
  },
  {
    term: 'Provisioned Concurrency',
    fullName: 'Concurrencia Aprovisionada en OCI Functions',
    category: 'Serverless',
    emoji: '🔥',
    kidMeaning:
      'Opción de OCI Functions que mantiene varias copias de tu función ya encendidas y listas para responder al instante, eliminando los Cold Starts.',
    analogy: 'Dejar el horno ya prendido y calientito para hornear pizzas sin esperar ni un segundo.'
  },
  {
    term: 'JWT',
    fullName: 'JSON Web Token (Pase VIP Digital)',
    category: 'Serverless',
    emoji: '🎫',
    kidMeaning:
      'Es un boleto digital firmado criptográficamente que demuestra quién es el usuario y qué permisos trae al llamar a tu API Gateway.',
    analogy: 'Una pulsera fosforescente con holograma en un parque de diversiones.'
  },
  {
    term: 'CORS',
    fullName: 'Cross-Origin Resource Sharing',
    category: 'Serverless',
    emoji: '🌐',
    kidMeaning:
      'Regla de seguridad del navegador que decide si una página web (ej. `miweb.com`) tiene permiso de llamar a tu API en otro dominio (ej. `api.miweb.com`).',
    analogy: 'Una lista de vecinos autorizados que pueden pedirte azúcar por la ventana.'
  },
  {
    term: 'CloudEvents',
    fullName: 'Estándar Abierto de Eventos en la Nube',
    category: 'Serverless',
    emoji: '🔔',
    kidMeaning:
      'Es el formato JSON estándar que usa **OCI Events** y **OCI Logging** para describir todo lo que sucede en la nube (quién, cuándo y qué cambió).',
    analogy: 'Un formato de carta estándar donde siempre vienen primero el remitente, la fecha y el asunto.'
  },
  {
    term: 'Kafka',
    fullName: 'Apache Kafka (Streaming de Datos)',
    category: 'Serverless',
    emoji: '🌊',
    kidMeaning:
      'Tecnología muy famosa para mover millones de mensajes en tiempo real. **OCI Streaming** es compatible con Kafka para que uses el mismo código sin administrar servidores.',
    analogy: 'Una autopista gigante de varios carriles donde circulan millones de mensajitos sin detenerse.'
  },
  {
    term: 'DLQ',
    fullName: 'Dead-Letter Queue (Cola de Mensajes Fallidos)',
    category: 'Serverless',
    emoji: '🚑',
    kidMeaning:
      'En **OCI Queue**, es una cola aparte donde se guardan los mensajes que fallaron muchas veces al procesarse, para que no atasquen la fila principal.',
    analogy: 'La caja de "pedidos con dirección borrosa" en la pizzería para revisarlos aparte sin frenar los demás pedidos.'
  },
  {
    term: 'KMS',
    fullName: 'Key Management Service (dentro de OCI Vault)',
    category: 'Seguridad',
    emoji: '🔐',
    kidMeaning:
      'Es la parte de **OCI Vault** que crea y protege tus llaves maestras de cifrado (Master Encryption Keys) para cifrar discos, bases de datos y firmar imágenes.',
    analogy: 'El llavero blindado del banco donde viven las llaves maestras de todas las cajas.'
  },
  {
    term: 'HSM',
    fullName: 'Hardware Security Module',
    category: 'Seguridad',
    emoji: '🏦',
    kidMeaning:
      'Un chip físico ultra-seguro (FIPS 140-2 Nivel 3) dentro de OCI Vault donde viven tus llaves de cifrado sin poder copiarse jamás hacia afuera.',
    analogy: 'Una caja fuerte de titanio soldada al piso del banco.'
  },
  {
    term: 'APM',
    fullName: 'Application Performance Monitoring',
    category: 'Observabilidad',
    emoji: '🧵',
    kidMeaning:
      'Servicio de OCI que rastrea una petición a través de todos tus microservicios (Traces y Spans) usando OpenTelemetry para descubrir exactamente qué parte está lenta.',
    analogy: 'Un GPS pegado a una pizza para ver en qué minuto exacto se retrasó el pedido.'
  },
  {
    term: 'MQL',
    fullName: 'Monitoring Query Language',
    category: 'Observabilidad',
    emoji: '📊',
    kidMeaning:
      'Lenguaje cortito de fórmulas usado en **OCI Monitoring** para consultar métricas (como errores por minuto o uso de CPU) y activar alarmas.',
    analogy: 'Una fórmula sencilla como "si la temperatura pasa de 90 grados por 2 minutos, ¡suena la alarma!".'
  }
];

// Sort longest terms first so multi-word terms like "NAT Gateway" match before single words
export const GLOSSARY_MAP = new Map(
  GLOSSARY_TERMS.map((item) => [item.term.toLowerCase(), item])
);

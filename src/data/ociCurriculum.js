export const EXAM_INFO = {
  code: '1Z0-1084-26',
  title: 'Oracle Cloud Infrastructure 2026 Developer Professional',
  questions: 50,
  durationMinutes: 90,
  passingScore: 68
};

export const RANKS = [
  { minPercent: 0, title: 'Explorador de Nubes', emoji: '🌱', color: '#10b981' },
  { minPercent: 15, title: 'Aprendiz de Contenedores', emoji: '🧱', color: '#0ea5e9' },
  { minPercent: 35, title: 'Piloto de Kubernetes', emoji: '🚀', color: '#6366f1' },
  { minPercent: 55, title: 'Héroe Serverless', emoji: '⚡', color: '#f59e0b' },
  { minPercent: 75, title: 'Guardián de la Bóveda', emoji: '🛡️', color: '#ec4899' },
  { minPercent: 95, title: 'Maestro OCI 2026', emoji: '👑', color: '#8b5cf6' }
];

export const WORLDS = [
  {
    id: 'cloud-native-fundamentals',
    number: 1,
    domainName: 'Cloud Native Fundamentals',
    worldTitle: 'Isla de las Nubes Mágicas',
    weight: 11,
    emoji: '☁️',
    badgeName: 'Medalla Nube Sabia',
    badgeEmoji: '🌤️',
    accent: '#0ea5e9',
    accentSoft: '#e0f2fe',
    gradient: 'linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)',
    summary:
      'Descubre cómo se construyen apps modernas divididas en piezas pequeñas, cómo se automatizan con CI/CD y cómo se conectan dentro de tu red en OCI.',
    concepts: [
      {
        id: 'cn-12factor',
        officialName: 'Cloud-Native Principles & 12-Factor App',
        emoji: '📜',
        tags: ['12-factor', 'stateless', 'cloud-native', 'escalabilidad', 'config'],
        kidExplanation:
          'Son las 12 reglas de oro para crear aplicaciones que vivan felices en la nube: no guardan recuerdos dentro de su propia memoria (son stateless), guardan sus ajustes afuera en variables de entorno y pueden clonarse rápido si llegan muchos usuarios.',
        analogy:
          'Es como una receta mágica de galletas: no importa en qué cocina del mundo la prepares, siempre sale igual porque los ingredientes están anotados afuera y ningún cocinero depende de su memoria.',
        deepDive:
          'Los factores más preguntados en el examen son: (1) Codebase único en Git, (3) Config en variables de entorno (nunca hardcodeada), (6) Processes stateless & share-nothing (el estado vive en BD, Redis u Object Storage), (9) Disposability (inicio rápido y apagado elegante con SIGTERM), (10) Dev/Prod parity y (11) Logs como flujos de eventos hacia stdout/stderr.',
        examTrap:
          'Trampa clásica: guardar sesiones de usuario o archivos subidos en el disco local del contenedor o VM. En Cloud-Native el almacenamiento local es efímero; el estado siempre va a servicios externos (Autonomous DB, Object Storage, OCI Cache).',
        memoryTrick:
          '12-Factor = Stateless + Config en entorno + Logs a stdout + Arranque y apagado rápido.'
      },
      {
        id: 'cn-microservices',
        officialName: 'Microservices Architecture vs. Monolith',
        emoji: '🧩',
        tags: ['microservicios', 'monolito', 'desacoplamiento', 'api', 'database-per-service'],
        kidExplanation:
          'En un monolito toda la app es un bloque gigante: si se rompe una esquina, se para todo. En microservicios, la app se divide en pequeños equipitos independientes que tienen su propia base de datos y hablan por APIs o mensajes.',
        analogy:
          'Un monolito es un muñeco de plastilina de una sola pieza. Los microservicios son piezas de LEGO: puedes cambiar el sombrero o agregarle alas sin desarmar toda la nave espacial.',
        deepDive:
          'Cada microservicio tiene ciclo de vida, lenguaje y escalado propio (Loose Coupling, High Cohesion). Patrones clave del examen: Database-per-Service (cada microservicio es dueño de sus datos), API Gateway como punto único de entrada, comunicación síncrona (REST/gRPC) vs. asíncrona (OCI Queue/Streaming) y Circuit Breaker / Retry con backoff exponencial para tolerar fallos.',
        examTrap:
          'Trampa clásica: creer que todos los microservicios deben compartir una sola base de datos con tablas cruzadas. Eso crea acoplamiento fuerte; en microservicios cada servicio gestiona su propio esquema/datos y se comunica por APIs o eventos.',
        memoryTrick:
          'Microservicios = Despliegue independiente + Escalado independiente + Loose Coupling + Datos propios.'
      },
      {
        id: 'cn-devops-cicd',
        officialName: 'OCI DevOps: Build Pipelines, Deployment Pipelines & Triggers',
        emoji: '🏭',
        tags: ['devops', 'ci/cd', 'build_spec.yaml', 'deployment pipeline', 'artifact registry'],
        kidExplanation:
          'OCI DevOps es una fábrica automática completa: cuando guardas código en Git, un Trigger despierta un Build Pipeline que compila y prueba tu app, guarda el paquete en OCIR o Artifact Registry, y un Deployment Pipeline la publica solita en OKE o Functions.',
        analogy:
          'Es como una banda transportadora de juguetes: tú metes el plano (Git), una máquina corta y prueba el juguete siguiendo la hoja de instrucciones (`build_spec.yaml`), lo guarda en la bodega (OCIR) y un robot lo coloca en la tienda (OKE/Functions).',
        deepDive:
          'Componentes exactos en OCI DevOps: (1) Code Repository (Git gestionado) o espejo de GitHub/GitLab; (2) Build Pipeline dirigido por `build_spec.yaml` con etapas Managed Build, Deliver Artifacts y Trigger Deployment; (3) Artifact Registry (JARs, manifiestos YAML) y OCIR (imágenes Docker); (4) Deployment Pipeline capaz de desplegar a OKE, OCI Functions e Instance Groups con estrategias Rolling, Blue/Green o Canary y etapas de Approval manual.',
        examTrap:
          'Trampa clásica: olvidar que OCI DevOps necesita un Dynamic Group y políticas IAM para leer repositorios, subir imágenes a OCIR y desplegar en OKE. Sin la policy `manage all-resources` o permisos específicos, el pipeline falla con 404/403.',
        memoryTrick:
          'Build Pipeline usa `build_spec.yaml` -> entrega a OCIR/Artifact Registry -> Deployment Pipeline publica en OKE/Functions.'
      },
      {
        id: 'cn-core-network',
        officialName: 'OCI Developer Core: Compartments, VCN, NAT & Service Gateway',
        emoji: '🗺️',
        tags: ['compartment', 'vcn', 'nat gateway', 'service gateway', 'cloud shell', 'cli'],
        kidExplanation:
          'Compartments son carpetas para ordenar y proteger tus recursos en OCI. La VCN es tu ciudad privada. Si una app en una calle privada necesita salir a internet usa NAT Gateway; si solo quiere hablar con servicios de OCI (como Object Storage u OCIR) sin tocar internet usa Service Gateway.',
        analogy:
          'Tu casa privada tiene dos puertas traseras: el NAT Gateway te deja salir a comprar afuera sin que ningún extraño pueda entrar, y el Service Gateway es un túnel privado directo al almacén de Oracle.',
        deepDive:
          'Para desarrolladores en OCI: las subnets privadas alojan Worker Nodes de OKE y OCI Functions por seguridad; las subnets públicas alojan Load Balancers y API Gateways públicos. Además, OCI Cloud Shell te da una terminal Linux gratuita dentro de la consola con `oci` CLI, `kubectl`, `docker`, `fn` CLI y `helm` ya preinstalados y autenticados.',
        examTrap:
          'Trampa clásica: colocar un Internet Gateway en una subnet privada para que una Function o Pod descargue librerías de npm/PyPI. Una subnet privada NO tiene IPs públicas, así que necesita un NAT Gateway (salida a internet) o un Service Gateway (tráfico privado a servicios OCI).',
        memoryTrick:
          'Subnet privada -> Internet = NAT Gateway. Subnet privada -> Servicios OCI (Object Storage/OCIR/Vault) = Service Gateway.'
      },
      {
        id: 'cn-ords-helidon',
        officialName: 'Cloud-Native Oracle Ecosystem: ORDS, Helidon & GraalVM',
        emoji: '☕',
        tags: ['ords', 'helidon', 'graalvm', 'autonomous database', 'rest'],
        kidExplanation:
          'Oracle tiene herramientas súper rápidas para crear microservicios modernos: **ORDS** convierte tus tablas de Oracle Autonomous Database en APIs REST en segundos sin escribir backend; **Helidon** es un marco ligero de Java para microservicios, y **GraalVM** compila tu código en un rayo que arranca en milisegundos.',
        analogy:
          'ORDS es una ventanilla exprés pegada directo a la base de datos para pedir datos por HTTP; Helidon + GraalVM son tenis con cohetes para que Java corra súper liviano en contenedores y Functions.',
        deepDive:
          '**ORDS (Oracle REST Data Services)** expone tablas, vistas y procedimientos de Autonomous Database como endpoints HTTPS REST/JSON (y soporta SODA para documentos JSON). **Helidon** (SE reactivo y MP MicroProfile) está optimizado para microservicios en OKE con soporte nativo para OpenTelemetry, health checks y métricas. **GraalVM Native Image** compila aplicaciones Java a binarios nativos de muy baja memoria y arranque casi instantáneo (ideal para reducir Cold Starts en OCI Functions).',
        examTrap:
          'Trampa clásica: escribir una capa completa de microservicios CRUD solo para exponer tablas de Autonomous Database por REST cuando la pregunta busca la forma más rápida y con menos código: eso es **ORDS**.',
        memoryTrick:
          'Exponer Oracle DB como REST sin código = **ORDS**. Microservicios Java ligeros en OCI = **Helidon + GraalVM**.'
      }
    ],
    quiz: [
      {
        id: 'q1-1',
        question:
          'Tu microservicio corre en una subnet privada de OKE y necesita descargar paquetes de un repositorio externo de internet, pero nadie desde internet debe poder iniciar conexiones hacia tus Pods. ¿Qué gateway configuras en la Route Table?',
        options: ['Internet Gateway', 'NAT Gateway', 'Service Gateway', 'Local Peering Gateway'],
        correctIndex: 1,
        explanation:
          '¡Exacto! El NAT Gateway es una puerta de salida de una sola vía: permite a tus recursos en subnets privadas salir a internet sin exponerlos a conexiones entrantes.'
      },
      {
        id: 'q1-2',
        question:
          'Un Pod en una subnet privada necesita leer y escribir archivos grandes en OCI Object Storage sin que el tráfico pase por el internet público. ¿Qué gateway debes usar?',
        options: ['NAT Gateway', 'Internet Gateway', 'Service Gateway', 'FastConnect público'],
        correctIndex: 2,
        explanation:
          '¡Súper! El Service Gateway crea un túnel privado dentro de la red de Oracle hacia servicios OCI (como Object Storage o Vault) sin salir jamás a internet.'
      },
      {
        id: 'q1-3',
        question:
          'En OCI DevOps, ¿qué archivo define los pasos de compilación, pruebas y empaquetado que ejecuta una etapa Managed Build dentro de un Build Pipeline?',
        options: ['func.yaml', 'build_spec.yaml', 'kubeconfig.yaml', 'cloud-init.yaml'],
        correctIndex: 1,
        explanation:
          '¡Correcto! `build_spec.yaml` es la hoja de instrucciones del Build Pipeline en OCI DevOps (equivalente a un archivo de CI).'
      },
      {
        id: 'q1-4',
        question:
          'Según la metodología 12-Factor App, ¿dónde debe guardar su estado de sesión y su configuración (como URLs de base de datos) una aplicación cloud-native?',
        options: [
          'En archivos locales del contenedor y constantes en el código fuente',
          'El estado en un servicio externo (BD/caché) y la configuración en variables de entorno',
          'Todo dentro del Dockerfile en texto plano',
          'En memoria RAM de un único servidor gigante'
        ],
        correctIndex: 1,
        explanation:
          '¡Brillante! Así los contenedores son stateless (desechables y clonables) y la misma imagen sirve para desarrollo, pruebas y producción cambiando solo las variables de entorno.'
      },
      {
        id: 'q1-5',
        question:
          '¿Cuál es el beneficio principal de usar OCI Cloud Shell al iniciar un proyecto de desarrollo en OCI?',
        options: [
          'Reemplaza a OKE para correr apps en producción 24/7',
          'Ofrece una terminal Linux en el navegador con OCI CLI, kubectl, fn CLI y Docker listos y preautenticados',
          'Almacena imágenes Docker como reemplazo de OCIR',
          'Sirve como balanceador de carga HTTP'
        ],
        correctIndex: 1,
        explanation:
          '¡Muy bien! Cloud Shell es tu caja de herramientas mágica dentro de la consola de OCI: ya trae las CLIs listas sin configurar nada en tu PC.'
      },
      {
        id: 'q1-6',
        question:
          '¿Cuál de las siguientes prácticas rompe el principio de desacoplamiento (Loose Coupling) en una arquitectura de microservicios?',
        options: [
          'Comunicarse mediante APIs REST o colas de mensajes',
          'Desplegar cada servicio con su propio pipeline CI/CD',
          'Hacer que 5 microservicios distintos lean y modifiquen directamente las mismas tablas internas de una sola base de datos compartida',
          'Escalar un microservicio sin reiniciar los demás'
        ],
        correctIndex: 2,
        explanation:
          '¡Ojo de águila! Compartir tablas internas acopla a todos los servicios: si uno cambia una columna, rompe a los otros 4. Cada microservicio debe ser dueño de sus datos.'
      }
    ]
  },
  {
    id: 'containerization-oke',
    number: 2,
    domainName: 'Cloud Native Applications & Containerization',
    worldTitle: 'Puerto de los Contenedores LEGO',
    weight: 33,
    emoji: '🐳',
    badgeName: 'Medalla Capitán K8s',
    badgeEmoji: '⚓',
    accent: '#6366f1',
    accentSoft: '#e0e7ff',
    gradient: 'linear-gradient(135deg, #4f46e5 0%, #818cf8 100%)',
    summary:
      'Domina Docker, OCIR y todos los secretos de Oracle Kubernetes Engine (OKE): redes VCN-Native, almacenamiento, escalado y contenedores serverless.',
    concepts: [
      {
        id: 'cnt-docker',
        officialName: 'Docker: Dockerfile, Images, Layers & Multi-Stage Builds',
        emoji: '📦',
        tags: ['docker', 'dockerfile', 'imagen', 'contenedor', 'capas', 'multi-stage', 'arm64'],
        kidExplanation:
          'Un Dockerfile es la receta paso a paso. Al cocinarla creas una Imagen (un molde congelado hecho de capas). Cuando enciendes esa imagen, nace un Contenedor corriendo tu app igual en cualquier computadora. Con Multi-Stage Builds tiras las ollas sucias y solo empacas el pastel listo.',
        analogy:
          'Dockerfile es la receta, la Imagen es el molde congelado en la nevera y el Contenedor es el pastel caliente. Multi-Stage es cocinar en una cocina grande pero llevar a la fiesta solo la cajita ligera del pastel.',
        deepDive:
          'Instrucciones clave: `FROM`, `WORKDIR`, `COPY`, `RUN` (crea capa en build), `EXPOSE`, `ENV`, `ENTRYPOINT` vs `CMD`. Las imágenes usan capas inmutables en caché (pon los pasos que menos cambian arriba para builds rápidos). Multi-stage builds reducen drásticamente el tamaño y la superficie de ataque (ej. compilar en `maven` o `node` y copiar el resultado a `alpine` o `distroless`). Ojo con la arquitectura CPU: si compilas en Mac ARM64 y despliegas en nodos OKE AMD64 (`x86_64`), el contenedor fallará con `Exec format error` (usa `docker buildx --platform linux/amd64`).',
        examTrap:
          'Trampa clásica: confundir `ImagePullBackOff` con `Exec format error`. Si la arquitectura de la imagen (ARM64 vs AMD64) no coincide con el Worker Node, la imagen SÍ se descarga, pero el Pod falla al arrancar con `Exec format error`.',
        memoryTrick:
          'Multi-stage = imágenes pequeñas y seguras. ARM64 en nodo AMD64 = `Exec format error` (no ImagePullBackOff).'
      },
      {
        id: 'cnt-ocir',
        officialName: 'Oracle Cloud Infrastructure Registry (OCIR) & imagePullSecrets',
        emoji: '🏪',
        tags: ['ocir', 'registry', 'auth token', 'imagepullsecrets', 'docker login'],
        kidExplanation:
          'OCIR es la biblioteca privada de Oracle donde guardas tus imágenes Docker. Para iniciar sesión NO usas tu contraseña normal, sino un Auth Token. Y si OKE quiere descargar una imagen privada de OCIR, debes darle ese permiso en un secreto llamado `imagePullSecrets`.',
        analogy:
          'OCIR es el casillero secreto donde guardas tus loncheras; para abrirlo necesitas una llave especial (Auth Token), y si le pides a un robot de OKE que saque una lonchera, debes darle una copia de esa llave (`imagePullSecrets`).',
        deepDive:
          'URL exacta: `<region-key>.ocir.io/<tenancy-namespace>/<repo-name>:<tag>` (ej. `iad.ocir.io/myns/myapp:v1`). Usuario para `docker login`: `<tenancy-namespace>/<username>` (o `<tenancy-namespace>/oracleidentitycloudservice/<email>` con IDCS/Identity Domains) y contraseña = **Auth Token**. En Kubernetes creas el secreto con `kubectl create secret docker-registry ocirsecret --docker-server=<region>.ocir.io --docker-username=<ns>/<user> --docker-password=<token>` y lo referencias en el YAML del Pod bajo `spec.imagePullSecrets`.',
        examTrap:
          'Trampa clásica: un Pod en OKE queda en `ImagePullBackOff` con una imagen privada de OCIR y las opciones te distraen solo con IAM Policies. En Kubernetes, el arreglo obligatorio dentro del manifiesto YAML es configurar `imagePullSecrets` (o verificar que el tag de la imagen exista exactamente en OCIR).',
        memoryTrick:
          'Login OCIR = `<namespace>/<user>` + Auth Token. Repo privado en OKE = `kubectl create secret docker-registry` + `imagePullSecrets`.'
      },
      {
        id: 'cnt-oke-arch',
        officialName: 'Oracle Kubernetes Engine (OKE): Control Plane, Worker Nodes & Kubeconfig',
        emoji: '🚢',
        tags: ['oke', 'control plane', 'worker nodes', 'kubectl', 'kubeconfig', 'enhanced cluster'],
        kidExplanation:
          'OKE es el Kubernetes gestionado por Oracle. Oracle cuida gratis/automáticamente el cerebro (Control Plane), mientras tus contenedores viven en barcos llamados Worker Nodes. Para conectarte con `kubectl`, descargas un mapa de acceso llamado `kubeconfig` usando la OCI CLI.',
        analogy:
          'Oracle maneja toda la torre de control del aeropuerto (Control Plane: radares, pistas, memoria `etcd`) y tú decides cuántos aviones (Worker Nodes) llevan a tus pasajeros.',
        deepDive:
          'El Control Plane gestionado por OCI incluye `kube-apiserver`, `etcd`, `kube-scheduler` y `kube-controller-manager` en alta disponibilidad. Para obtener el archivo kubeconfig ejecutas: `oci ce cluster create-kubeconfig --cluster-id <OCID> --file $HOME/.kube/config --region <region> --token-version 2.0.0`. OKE ofrece **Basic Clusters** y **Enhanced Clusters** (requeridos para Virtual Nodes, Workload Identity, add-ons gestionados y SLA financiero).',
        examTrap:
          'Trampa clásica: pensar que debes hacer backup manual de `etcd` o actualizar el Control Plane por SSH. En OKE el Control Plane es totalmente gestionado por Oracle; tú solo decides cuándo actualizar la versión de Kubernetes y gestionas tus Managed Worker Nodes.',
        memoryTrick:
          'Oracle gestiona Control Plane (`etcd`/API Server). Comando mágico de conexión: `oci ce cluster create-kubeconfig`. Funciones avanzadas (Virtual Nodes, Workload Identity) = Enhanced Cluster.'
      },
      {
        id: 'cnt-oke-networking',
        officialName: 'OKE Networking: VCN-Native Pod Networking vs. Flannel CNI',
        emoji: '🛣️',
        tags: ['vcn-native', 'flannel', 'cni', 'nsg', 'pod ip', 'networking'],
        kidExplanation:
          'Hay dos formas de darle direcciones (IPs) a tus Pods en OKE: con **Flannel** los Pods usan direcciones secretas internas que solo existen dentro del clúster; con **VCN-Native Pod Networking**, cada Pod recibe una dirección real de tu ciudad (VCN) y puede tener sus propios guardias de seguridad (NSGs).',
        analogy:
          'Flannel es como extensiones telefónicas internas de una escuela (solo funcionan adentro). VCN-Native es darle a cada niño su propio celular real de la ciudad para poder ponerle reglas de seguridad individuales.',
        deepDive:
          'En **Flannel (Overlay)** los Pods reciben IPs de un CIDR privado encapsulado con VXLAN; ahorra IPs de la VCN pero no permite aplicar NSGs ni Security Lists por Pod individual y tiene leve overhead de encapsulación. En **VCN-Native Pod Networking (Recomendado)** los Pods toman IPs reales de una subnet de la VCN: soporta NSGs directos a nivel de Pod, mejor rendimiento de red, integración directa con servicios OCI y es obligatorio para Virtual Nodes.',
        examTrap:
          'Trampa MUY frecuente en el examen: si el escenario pide aplicar OCI Network Security Groups (NSGs) o Security Lists directamente a Pods individuales, o eliminar el overhead de red overlay, la respuesta SIEMPRE es **VCN-Native Pod Networking**, jamás Flannel.',
        memoryTrick:
          'NSG / IP real de VCN por Pod individual = **VCN-Native Pod Networking**. Ahorrar IPs de VCN con red overlay = **Flannel**.'
      },
      {
        id: 'cnt-k8s-objects',
        officialName: 'Kubernetes Objects: Pods, Deployments, Services, LoadBalancer & Ingress',
        emoji: '🧱',
        tags: ['pod', 'deployment', 'service', 'loadbalancer', 'ingress', 'clusterip', 'configmap'],
        kidExplanation:
          'Un Pod envuelve a tu contenedor. Un Deployment asegura que siempre haya N Pods vivos y actualiza sin caída. Un Service les da una IP estable (`ClusterIP` interno, `LoadBalancer` crea un OCI Load Balancer público o privado) y un Ingress enruta URLs como `/api` y `/shop` usando un solo Load Balancer.',
        analogy:
          'Pod = habitación, Deployment = conserje que mantiene 3 habitaciones abiertas, Service LoadBalancer = puerta principal con portero OCI, Ingress = recepcionista que te manda al pasillo `/pizzas` o `/helados`.',
        deepDive:
          'En OKE, al crear un `Service` de tipo `LoadBalancer`, OCI aprovisiona automáticamente un OCI Load Balancer (puedes personalizarlo con anotaciones como `oci.oraclecloud.com/load-balancer-type: "nlb"` para Network Load Balancer o `service.beta.kubernetes.io/oci-load-balancer-internal: "true"` para interno). Usa `ConfigMap` para configuración no sensible y `Secret` (cifrado con OCI Vault KMS en OKE) para datos sensibles. Probes clave: `livenessProbe` (reinicia Pod colgado) y `readinessProbe` (deja de enviarle tráfico hasta que esté listo).',
        examTrap:
          'Trampa clásica: confundir `livenessProbe` con `readinessProbe`. Si un Pod tarda en calentar y recibe tráfico demasiado pronto devolviendo 500, necesitas una **`readinessProbe`** (no liveness, que lo mataría y reiniciaría en bucle).',
        memoryTrick:
          'Liveness = ¿está vivo? (si no, reinicia). Readiness = ¿está listo para recibir tráfico? (si no, lo saca del Service).'
      },
      {
        id: 'cnt-oke-nodes',
        officialName: 'OKE Node Types: Managed Nodes vs. Virtual Nodes',
        emoji: '🤖',
        tags: ['managed nodes', 'virtual nodes', 'serverless kubernetes', 'node pool', 'enhanced'],
        kidExplanation:
          'En OKE puedes usar **Managed Nodes** (máquinas virtuales que tú eliges, escalas y parcheas) o **Virtual Nodes** (nodos serverless donde Oracle gestiona toda la máquina por debajo y tú solo pagas por la CPU y memoria de tus Pods).',
        analogy:
          'Managed Nodes es tener tu propio autobús escolar y llevarlo al mecánico; Virtual Nodes es pedir transporte mágico donde solo pagas por los asientos exactos que ocupan tus niños.',
        deepDive:
          'Los **Virtual Nodes** requieren un **OKE Enhanced Cluster** y **VCN-Native Pod Networking**. Eliminan la gestión de parches del OS, upgrades de worker nodes y capacity planning de VMs. Tienen algunas restricciones (no permiten pods privilegiados ni `DaemonSets` tradicionales de host). Los **Managed Nodes** dan control total (shapes GPU, Bare Metal, DaemonSets, SSH/custom cloud-init).',
        examTrap:
          'Trampa clásica: elegir Virtual Nodes cuando el escenario requiere correr un `DaemonSet` privilegiado con acceso al sistema operativo del host (eso requiere Managed Nodes), o elegir Managed Nodes cuando el requisito explícito es "Kubernetes sin administrar parches ni infraestructura de nodos" (eso es Virtual Nodes).',
        memoryTrick:
          'Cero administración de OS/nodos en OKE = **Virtual Nodes** (requiere Enhanced Cluster + VCN-Native).'
      },
      {
        id: 'cnt-oke-storage',
        officialName: 'Persistent Storage in OKE: Block Volume (RWO) vs. File Storage (RWX)',
        emoji: '💾',
        tags: ['pvc', 'pv', 'storageclass', 'block volume', 'file storage', 'rwo', 'rwx', 'csi'],
        kidExplanation:
          'Los contenedores olvidan todo al apagarse. Para guardar archivos en OKE pides espacio con un PersistentVolumeClaim (PVC): **OCI Block Volume** si solo 1 Pod a la vez escribirá (`ReadWriteOnce`), o **OCI File Storage (FSS)** si muchos Pods en distintos nodos comparten la misma carpeta (`ReadWriteMany`).',
        analogy:
          'Block Volume es tu diario personal con candado (solo tú escribes). File Storage es una pizarra gigante del salón donde muchos compañeros pueden escribir al mismo tiempo.',
        deepDive:
          'OKE usa el CSI driver de OCI (`oci-bv` StorageClass por defecto para Block Volume con aprovisionamiento dinámico). Para compartir datos entre múltiples Pods en distintos nodos o Availability Domains, crea un sistema de archivos NFS en **OCI File Storage Service (FSS)** y móntalo con `accessModes: [ReadWriteMany]`. Recuerda: un Block Volume vive en un solo Availability Domain (el Pod debe programarse en el mismo AD).',
        examTrap:
          'Trampa clásica: intentar montar un `OCI Block Volume` con `ReadWriteMany` en varios Worker Nodes distintos. Block Volume solo soporta `ReadWriteOnce` (RWO); para `ReadWriteMany` (RWX) en OKE la respuesta siempre es **OCI File Storage (FSS)**.',
        memoryTrick:
          '1 Pod / `ReadWriteOnce` (RWO) = **OCI Block Volume** (`oci-bv`). Varios Pods / `ReadWriteMany` (RWX) = **OCI File Storage (FSS)**.'
      },
      {
        id: 'cnt-oke-scaling',
        officialName: 'Scaling in OKE: HPA, VPA, KEDA & Cluster Autoscaler',
        emoji: '📈',
        tags: ['hpa', 'vpa', 'keda', 'cluster autoscaler', 'autoscaling', 'metrics'],
        kidExplanation:
          'Si llegan muchos usuarios, **HPA** crea más copias de tus Pods. **VPA** hace a cada Pod más fuerte (más CPU/RAM). **KEDA** escala Pods según mensajes esperando en OCI Streaming o Queue (¡incluso hasta 0!). Y si ya no caben más Pods en tus barcos, **Cluster Autoscaler** agrega más Worker Nodes.',
        analogy:
          'HPA trae más meseros, VPA les da músculos más grandes, KEDA mira la fila de pedidos en la ventana para llamar meseros al instante, y Cluster Autoscaler abre un comedor nuevo cuando ya no caben.',
        deepDive:
          'Flujo real del examen: HPA escala réplicas de Pods (por CPU, memoria o métricas custom). Cuando HPA crea Pods que quedan en estado `Pending` por falta de recursos en el clúster, el **Cluster Autoscaler** detecta esos Pods pendientes y agrega Worker Nodes al Node Pool (respetando `min` y `max`). Para escalar consumidores de **OCI Streaming** u **OCI Queue** dinámicamente según mensajes sin leer (y bajar hasta 0 cuando no hay tráfico), se usa **KEDA (Kubernetes Event-driven Autoscaling)** o HPA con métricas de OCI Monitoring.',
        examTrap:
          'Trampa clásica: si los Pods están en estado `Pending` por falta de CPU/RAM en los nodos, agregar más reglas al HPA NO lo resuelve; necesitas el **Cluster Autoscaler** para sumar Worker Nodes.',
        memoryTrick:
          'Más Pods = HPA. Escalar por eventos/mensajes (hasta 0) = KEDA. Pods `Pending` sin espacio = Cluster Autoscaler.'
      },
      {
        id: 'cnt-container-instances',
        officialName: 'OCI Container Instances (Serverless Containers)',
        emoji: '⚡',
        tags: ['container instances', 'serverless containers', 'sin kubernetes', 'ocir'],
        kidExplanation:
          'Es la forma más rápida de correr 1 o varios contenedores en OCI sin crear un clúster de Kubernetes ni administrar servidores. Solo eliges tu imagen en OCIR, cuánta CPU/RAM quieres, la subnet y ¡a correr en segundos!',
        analogy:
          'Si solo quieres calentar una pizza rápida, usas un microondas (Container Instances) en vez de montar toda la cocina de un restaurante gigante (OKE).',
        deepDive:
          'Ideal para APIs simples, jobs batch, tareas CI/CD o apps contenedorizadas pequeñas donde Kubernetes sería excesivo. Soporta imágenes de OCIR o Docker Hub, asignación de IP pública/privada en VCN, variables de entorno y Resource Principals. A diferencia de OCI Functions, no tiene límite corto de tiempo de ejecución (puede correr continuamente 24/7).',
        examTrap:
          'Trampa clásica: elegir OCI Functions para un proceso de larga duración (ej. 45 minutos procesando video) o elegir OKE cuando el requisito dice "correr un contenedor simple con mínimo esfuerzo operativo y sin administrar Kubernetes". Ahí gana **OCI Container Instances**.',
        memoryTrick:
          'Contenedor 24/7 o tarea larga SIN Kubernetes y SIN administrar VMs = **OCI Container Instances**.'
      },
      {
        id: 'cnt-stateful-daemon',
        officialName: 'Kubernetes Workloads: Deployments vs. StatefulSets vs. DaemonSets',
        emoji: '🏗️',
        tags: ['statefulset', 'daemonset', 'deployment', 'cronjob', 'job', 'oke'],
        kidExplanation:
          'No todos los Pods son iguales en Kubernetes: usa **Deployment** para apps sin memoria (como páginas web clonables), **StatefulSet** para apps que necesitan nombre fijo y disco propio (como bases de datos), y **DaemonSet** cuando quieres que haya exactamente 1 agente en CADA barco (Worker Node).',
        analogy:
          'Deployment = meseros intercambiables; StatefulSet = cuartos de hotel numerados (Cuarto 0, Cuarto 1) donde cada huésped conserva su propia maleta; DaemonSet = un guardia de seguridad parado obligatoriamente en cada piso del edificio.',
        deepDive:
          'En OKE: **Deployment** crea Pods stateless intercambiables con nombres aleatorios. **StatefulSet** garantiza identidad de red estable (`app-0`, `app-1`), orden secuencial de arranque/parada y un `PersistentVolumeClaim` dedicado por réplica. **DaemonSet** ejecuta una copia del Pod en cada Worker Node (ej. recolectores de logs Fluentd o agentes de monitoreo; recuerda que NO corren en Virtual Nodes). **Job / CronJob** ejecutan tareas puntuales o programadas hasta completarse.',
        examTrap:
          'Trampa clásica: desplegar un clúster de base de datos o Kafka con un `Deployment` normal compartiendo un solo disco. Para cargas con estado e identidad persistente por réplica, siempre es **`StatefulSet`**.',
        memoryTrick:
          'Stateless = Deployment | Identidad + disco propio por Pod = StatefulSet | 1 agente por cada nodo = DaemonSet.'
      }
    ],
    quiz: [
      {
        id: 'q2-1',
        question:
          'Un equipo despliega un microservicio en OKE usando una imagen privada en OCIR y los Pods quedan en estado `ImagePullBackOff`. ¿Cuáles son las dos causas más probables?',
        options: [
          'Falta configurar `imagePullSecrets` con un Auth Token válido en el manifiesto o el tag de la imagen no existe en OCIR',
          'El API Gateway tiene Rate Limiting activado y falta un Topic de Notifications',
          'Falta OCI Vault HSM y la imagen fue compilada para ARM64',
          'El clúster usa VCN-Native en lugar de Flannel'
        ],
        correctIndex: 0,
        explanation:
          '¡Exacto! `ImagePullBackOff` ocurre cuando Kubernetes no puede descargar la imagen: casi siempre por falta de `imagePullSecrets` (con Auth Token) para repos privados o por un error en el nombre/tag en OCIR.'
      },
      {
        id: 'q2-2',
        question:
          'Tu equipo compila una imagen Docker en laptops ARM64 y la sube a OCIR. Al desplegarla en un Node Pool de OKE con nodos AMD64 (`x86_64`), la imagen se descarga bien pero el contenedor crashea al arrancar. ¿Qué error verás?',
        options: [
          'ImagePullBackOff',
          'Exec format error',
          'HTTP 429 Too Many Requests',
          'ReadWriteMany conflict'
        ],
        correctIndex: 1,
        explanation:
          '¡Súper! Como la imagen sí existe y tiene credenciales válidas, Kubernetes la descarga; el fallo ocurre al intentar ejecutar binarios ARM64 en un CPU AMD64 (`Exec format error`).'
      },
      {
        id: 'q2-3',
        question:
          'Necesitas aplicar OCI Network Security Groups (NSGs) directamente a Pods individuales en OKE y evitar el overhead de una red overlay. ¿Qué opción de red debes elegir al crear el clúster?',
        options: [
          'Flannel CNI Overlay',
          'VCN-Native Pod Networking',
          'OCI Service Gateway únicamente',
          'NodePort sin CNI'
        ],
        correctIndex: 1,
        explanation:
          '¡Trampa esquivada! VCN-Native Pod Networking asigna IPs reales de tu VCN a cada Pod, permitiendo aplicar NSGs y Security Lists directamente por Pod sin encapsulación.'
      },
      {
        id: 'q2-4',
        question:
          'Tres Pods en distintos Worker Nodes de OKE deben leer y escribir simultáneamente en el mismo directorio compartido (`ReadWriteMany`). ¿Qué servicio de OCI debes usar?',
        options: [
          'OCI Block Volume (`oci-bv`)',
          'OCI File Storage Service (FSS)',
          'Disco efímero `emptyDir`',
          'OCI Archive Storage'
        ],
        correctIndex: 1,
        explanation:
          '¡Correcto! Block Volume solo soporta `ReadWriteOnce` (1 nodo a la vez). Para `ReadWriteMany` compartido entre varios Pods/nodos, siempre es OCI File Storage (FSS).'
      },
      {
        id: 'q2-5',
        question:
          'Un consumidor en OKE procesa millones de mensajes de OCI Streaming y debe escalar Pods automáticamente según el volumen de mensajes sin leer (y bajar a cero cuando no haya tráfico). ¿Qué enfoque es el recomendado?',
        options: [
          'Escalar manualmente con `kubectl scale` cada hora',
          'Usar KEDA o HPA con métricas personalizadas de OCI Monitoring',
          'Cambiar el Pod a un monolito en una sola VM',
          'Desactivar las readinessProbes'
        ],
        correctIndex: 1,
        explanation:
          '¡Brillante! KEDA (Kubernetes Event-driven Autoscaling) o HPA basado en métricas de OCI Monitoring permite escalar Pods en función de la carga real de Streaming/Queue.'
      },
      {
        id: 'q2-6',
        question:
          'Tu app en OKE tarda 25 segundos en cargar datos al iniciar. Durante esos segundos, Kubernetes ya le manda tráfico y los usuarios reciben errores 500. ¿Qué sonda debes configurar en el Pod?',
        options: [
          'readinessProbe',
          'imagePullSecrets',
          'Cluster Autoscaler',
          'livenessProbe solamente con timeout de 1 segundo'
        ],
        correctIndex: 0,
        explanation:
          '¡Excelente! La `readinessProbe` avisa a Kubernetes cuándo el Pod está realmente listo para recibir tráfico del Service, evitando errores 500 durante el arranque.'
      }
    ]
  },
  {
    id: 'serverless-technologies',
    number: 3,
    domainName: 'Leveraging Serverless Technologies',
    worldTitle: 'Parque de los Superhéroes Serverless',
    weight: 33,
    emoji: '⚡',
    badgeName: 'Medalla Rayo Veloz',
    badgeEmoji: '🌩️',
    accent: '#f59e0b',
    accentSoft: '#fef3c7',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
    summary:
      'Haz que tu código despierte solo cuando se necesita con Functions, controla las puertas con API Gateway y domina cuándo usar Events, Streaming, Queue o Notifications.',
    concepts: [
      {
        id: 'srv-functions',
        officialName: 'OCI Functions, Fn Project & `fn deploy` CLI',
        emoji: '🦸',
        tags: ['functions', 'fn project', 'func.yaml', 'fn deploy', 'fn invoke', 'serverless'],
        kidExplanation:
          'OCI Functions (basado en Fn Project) ejecuta tu código solo cuando alguien lo llama. Todo vive en una carpeta con `func.yaml` y con un solo comando mágico (`fn deploy`) construye la imagen Docker, la sube a OCIR y registra tu función en la nube.',
        analogy:
          'Es como un superhéroe que duerme tranquilo y solo aparece cuando encienden la señal en el cielo; cuando termina su misión desaparece y solo pagas por los segundos que voló.',
        deepDive:
          'Ciclo de vida CLI: `fn init --runtime python mi-func` (crea `func.yaml` y código) -> `fn deploy --app mi-app` (hace `docker build` + `docker push` a OCIR + registra la función en OCI Functions en un solo paso) -> `fn invoke mi-app mi-func`. Límites importantes para el examen: timeout máximo **300 segundos (5 minutos)**, memoria configurable hasta 2048 MB (o 3072 MB según shape), payload máximo 6 MB. Las funciones corren dentro de una **Application** asociada a subnets de tu VCN.',
        examTrap:
          'Trampa clásica: pensar que debes correr manualmente `docker build`, `docker tag`, `docker push` y luego registrar en la consola. El comando `fn deploy --app <APP>` automatiza TODO eso en un solo paso.',
        memoryTrick:
          '`fn deploy --app <APP>` = Build + Push a OCIR + Deploy. Timeout máx = 300s (5 min).'
      },
      {
        id: 'srv-provisioned-concurrency',
        officialName: 'OCI Functions: Cold Starts & Provisioned Concurrency',
        emoji: '🔥',
        tags: ['cold start', 'provisioned concurrency', 'latencia', 'warm', 'functions'],
        kidExplanation:
          'Cuando una función lleva tiempo dormida, la primera vez que la llamas tarda unos segundos en ponerse las botas (Cold Start). Para evitar esa espera en apps súper rápidas, activas **Provisioned Concurrency**, que mantiene a unos superhéroes ya despiertos y calentando motores.',
        analogy:
          'Es la diferencia entre esperar a que el panadero prenda el horno cuando llegas (Cold Start) vs. tener el horno ya calientito listo para hornear tu pizza al instante (Provisioned Concurrency).',
        deepDive:
          'OCI Functions escala automáticamente de 0 a miles de ejecuciones, pero la inicialización de contenedores desde cero genera latencia (*cold start*). Configurando **Provisioned Concurrency** (en múltiplos según la memoria asignada), OCI pre-inicializa y mantiene caliente un número fijo de instancias de ejecución listas para responder con latencia sub-segundo ante picos repentinos.',
        examTrap:
          'Trampa MUY preguntada: si el examen pregunta cómo eliminar *cold starts* en una OCI Function crítica ante picos de tráfico, NO elijas "subir el timeout" ni "hacer llamadas falsas con un cron". La respuesta oficial y correcta es **Provisioned Concurrency**.',
        memoryTrick:
          'Eliminar Cold Starts / mantener funciones calientes ante picos = **Provisioned Concurrency**.'
      },
      {
        id: 'srv-apigw',
        officialName: 'OCI API Gateway: Deployments, Routes & Backends',
        emoji: '🚦',
        tags: ['api gateway', 'http_backend', 'oracle_functions_backend', 'stock_response_backend'],
        kidExplanation:
          'API Gateway es la entrada oficial HTTPS para todas tus APIs. Creas un Deployment con rutas (como `/v1/pedidos`) y decides a qué Backend enviarla: una OCI Function, un servidor HTTP/OKE o una respuesta fija de mentira/mantenimiento (Stock Response).',
        analogy:
          'Es el portero amable de un parque de diversiones: revisa tu boleto y te manda por el camino correcto hacia la montaña rusa (OKE), el show exprés (Functions) o un letrero de aviso rápido (Stock Response).',
        deepDive:
          'Memoriza los 3 tipos exactos de Backend en OCI API Gateway: (1) `ORACLE_FUNCTIONS_BACKEND` (apunta al OCID de una OCI Function; requiere IAM Policy para que el Gateway invoque funciones), (2) `HTTP_BACKEND` (apunta a URLs de OKE, Load Balancers o servicios externos) y (3) `STOCK_RESPONSE_BACKEND` (devuelve status/body fijo directamente desde el Gateway, ideal para mocks o mantenimiento). Un Gateway puede ser Público o Privado dentro de tu VCN.',
        examTrap:
          'Trampa clásica: intentar conectar API Gateway a una OCI Function usando `HTTP_BACKEND` con una IP pública de la función. Las funciones no tienen IP pública fija; siempre se conectan con **`ORACLE_FUNCTIONS_BACKEND`** (usando su OCID) + política IAM `use functions-family`.',
        memoryTrick:
          '3 Backends exactos: `HTTP_BACKEND`, `ORACLE_FUNCTIONS_BACKEND`, `STOCK_RESPONSE_BACKEND`.'
      },
      {
        id: 'srv-apigw-policies',
        officialName: 'API Gateway Policies: JWT, Authorizer Functions, Rate Limiting & Transforms',
        emoji: '🛡️',
        tags: ['jwt', 'authorizer function', 'rate limiting', 'cors', 'transform', 'caching'],
        kidExplanation:
          'Antes de dejar pasar a alguien a tus apps, el API Gateway puede revisar pases VIP (JWT o una Authorizer Function hecha por ti), frenar a los que piden demasiado rápido (Rate Limiting), traducir los mensajes (Header/Body Transformations), guardar respuestas repetidas (Response Caching) y controlar CORS.',
        analogy:
          'Es el guardia inteligente de la heladería: revisa la pulsera VIP (JWT), deja pasar máximo 5 niños por minuto (Rate Limiting) y si piden el mismo folleto de sabores se los da de su bolsillo sin molestar a la cocina (Caching).',
        deepDive:
          'Políticas nativas clave en API Gateway: **Authentication** (JWT validation con OAuth2/OIDC o una **Authorizer Function** para lógica custom que devuelve un contexto de autorización), **Rate Limiting** (por IP o por clave de usuario, devuelve HTTP `429 Too Many Requests`), **Request/Response Transformations** (agregar/modificar headers, query params o transformar body), **CORS**, **Request Validation** y **Response Caching** (usando caché externo o integrado para reducir llamadas al backend).',
        examTrap:
          'Trampa clásica: cuando un escenario pide validar un formato de token propietario (no estándar JWT) en API Gateway, la respuesta correcta es una **Authorizer Function**, no intentar forzar JWT validation.',
        memoryTrick:
          'Token estándar OAuth2/OIDC = JWT Policy. Validación personalizada = Authorizer Function. Frenar abuso (429) = Rate Limiting.'
      },
      {
        id: 'srv-events',
        officialName: 'OCI Events Service (CloudEvents & Rules)',
        emoji: '🔔',
        tags: ['events', 'cloudevents', 'rules', 'objectcreate', 'event-driven'],
        kidExplanation:
          'OCI Events escucha todo lo que pasa en tu nube usando el estándar abierto **CloudEvents**. Creas una Regla: "Si alguien sube un archivo a Object Storage (`ObjectCreate`), ¡dispara automáticamente una OCI Function, manda a Streaming o envía una Notificación!".',
        analogy:
          'Es un timbre mágico conectado a un robot: en cuanto el cartero mete una carta al buzón (Object Storage), el timbre suena y el robot la abre solito sin tener que asomarse cada minuto.',
        deepDive:
          'Para que un bucket de Object Storage emita eventos, debes activar explícitamente **"Emit Object Events"** en la configuración del bucket (¡detalle muy preguntado!). Las reglas de OCI Events filtran por Event Type, Compartment y atributos, y soportan exactamente **3 tipos de acciones destino**: (1) **OCI Functions**, (2) **OCI Streaming** y (3) **OCI Notifications**.',
        examTrap:
          'Trampa clásica: configurar una regla de OCI Events para `ObjectCreate` en Object Storage y preguntarte por qué nunca se dispara. ¡Porque olvidaste activar la casilla **"Emit Object Events"** en el bucket!',
        memoryTrick:
          'OCI Events = CloudEvents + 3 destinos (Functions, Streaming, Notifications). En Object Storage activa "Emit Object Events".'
      },
      {
        id: 'srv-streaming',
        officialName: 'OCI Streaming Service (Apache Kafka Compatible)',
        emoji: '🌊',
        tags: ['streaming', 'kafka', 'partitions', 'cursors', 'consumer groups', 'retention'],
        kidExplanation:
          'OCI Streaming maneja ríos gigantes de datos en tiempo real y habla el mismo idioma que **Apache Kafka**. Los datos viajan en carriles llamados **Partitions**, los equipos de lectores se coordinan con **Consumer Groups** y cada lector usa un separador llamado **Cursor** para recordar dónde quedó.',
        analogy:
          'Es una banda giratoria de sushi gigante: los chefs ponen miles de platos sin parar en varios carriles (Partitions), varios equipos comen sin repetirse platos (Consumer Groups) y los platos siguen dando vueltas por hasta 7 días por si alguien quiere repetir.',
        deepDive:
          'Es un log *append-only* distribuido de altísimo rendimiento (ingesta IoT, telemetría, logs, clickstreams). Retención configurable de **24 horas hasta 7 días**. Los mensajes NO se borran al leerse: múltiples Consumer Groups pueden leer el mismo flujo de forma independiente usando **Cursors** (`TRIM_HORIZON`, `LATEST`, `AT_OFFSET`, `AT_TIME`). Se agrupa en **Stream Pools** (donde configuras endpoints públicos o privados y compatibilidad Kafka).',
        examTrap:
          'Trampa clásica: elegir OCI Streaming cuando necesitas que trabajadores independientes marquen mensajes individuales como "completados" (ACK) con Visibility Timeout y Dead-Letter Queue. Eso NO es Streaming, eso es **OCI Queue**.',
        memoryTrick:
          'Kafka API + Partitions + Cursors + múltiples consumidores leyendo el mismo río + retención hasta 7 días = **OCI Streaming**.'
      },
      {
        id: 'srv-queue',
        officialName: 'OCI Queue Service (Point-to-Point & DLQ)',
        emoji: '📬',
        tags: ['queue', 'mensajería', 'visibility timeout', 'dlq', 'dead-letter queue', 'ack'],
        kidExplanation:
          'OCI Queue es una fila ordenada de tareas para desacoplar microservicios. Un trabajador toma un mensaje y este se vuelve invisible un ratito (**Visibility Timeout**) mientras lo procesa; cuando termina lo borra (ACK). Si el trabajador falla muchas veces, el mensaje pasa a la **Dead-Letter Queue (DLQ)**.',
        analogy:
          'Es la fila de tickets en una pizzería: un cocinero toma un pedido y lo guarda mientras hornea (Visibility Timeout); si se quema la cocina, el pedido vuelve a la fila para otro cocinero. Si un pedido está mal escrito 5 veces, va a la caja de "pedidos problema" (DLQ).',
        deepDive:
          'Mensajería asíncrona punto a punto (cada mensaje es procesado por UN solo consumidor y eliminado tras confirmarlo explícitamente). Soporta **Channels** (para agrupar/ordenar mensajes por clave), **Visibility Timeout** (evita doble procesamiento mientras un worker trabaja, pero re-entrega si el worker crashea), **Dead-Letter Queue (DLQ)** para mensajes venenosos y compatibilidad con protocolo **STOMP** y REST API.',
        examTrap:
          'Trampa clásica: confundir OCI Queue con OCI Streaming. Palabras mágicas que apuntan 100% a **OCI Queue**: *"individual message acknowledgement"*, *"visibility timeout"*, *"dead-letter queue (DLQ)"*, *"task queue / worker pool"*.',
        memoryTrick:
          '1 mensaje -> 1 worker + ACK individual + Visibility Timeout + DLQ = **OCI Queue**.'
      },
      {
        id: 'srv-messaging-matrix',
        officialName: 'Decision Matrix: Events vs. Notifications vs. Queue vs. Streaming',
        emoji: '🧭',
        tags: ['comparativa', 'events', 'notifications', 'queue', 'streaming', 'pub/sub'],
        kidExplanation:
          '¡El mapa maestro para nunca confundir los 4 servicios de mensajería de OCI! Events = timbre cuando cambia algo en OCI; Notifications = megáfono que avisa a muchos a la vez; Queue = fila de tareas donde cada uno hace una; Streaming = río gigante tipo Kafka.',
        analogy:
          'Timbre de la puerta (Events), altavoz de la escuela (Notifications), fila de tickets de cocina (Queue) y banda giratoria gigante de sushi (Streaming).',
        deepDive:
          'Regla de oro para elegir en el examen: (1) ¿Reaccionar a un cambio de estado en un recurso OCI (ej. subir objeto a bucket, crear VM)? -> **OCI Events**. (2) ¿Enviar el mismo aviso a múltiples suscriptores humanos o sistemas (Email, Slack, PagerDuty, HTTPS, Function - fan-out Pub/Sub)? -> **OCI Notifications**. (3) ¿Cola de trabajos asíncronos con ACK por mensaje, Visibility Timeout y DLQ? -> **OCI Queue**. (4) ¿Millones de eventos/seg en tiempo real, orden por partición, replay y compatibilidad Kafka? -> **OCI Streaming**.',
        examTrap:
          'Trampa clásica: usar OCI Notifications como cola de tareas de alto volumen con reintentos complejos o usar OCI Queue para enviar correos a un equipo. Notifications es Pub/Sub fan-out; Queue es cola de tareas worker-to-worker.',
        memoryTrick:
          'Cambio en OCI = Events | Megáfono a varios = Notifications | Fila con ACK/DLQ = Queue | Río Kafka = Streaming.'
      },
      {
        id: 'srv-fn-config',
        officialName: 'OCI Functions Configuration: `fn config`, Memory/CPU Scaling & Context',
        emoji: '🎛️',
        tags: ['fn config', 'memoria', 'cpu', 'context', 'variables de entorno', 'custom dockerfile'],
        kidExplanation:
          'Puedes pasarle ajustes a tu función sin tocar ni recompilar el código usando `fn config app` (para todas las funciones de la app) o `fn config function` (solo para una). ¡Y un truco genial: si le das más memoria RAM a tu función, Oracle también le da automáticamente un cerebro (CPU) más rápido!',
        analogy:
          'Es como darle una mochila más grande a tu superhéroe: en OCI Functions, mientras más grande es la mochila (RAM), ¡más fuertes se vuelven sus músculos (CPU) al mismo tiempo!',
        deepDive:
          'Comandos clave del examen: `fn config app <app-name> <KEY> <VALUE>` y `fn config function <app-name> <fn-name> <KEY> <VALUE>` (nunca para secretos — los secretos van en OCI Vault!). La memoria permitida (128, 256, 512, 1024, 2048 MB) determina proporcionalmente la CPU y el ancho de banda asignados: si una función es lenta por cálculo intensivo de CPU, **aumentar la memoria** la acelera. También puedes usar un `Dockerfile` personalizado con `runtime: docker` en `func.yaml` para lenguajes no nativos.',
        examTrap:
          'Trampa clásica: cuando una OCI Function hace mucho cálculo matemático y tarda demasiado, el examen pregunta cómo darle más CPU. En OCI Functions no existe un control separado de CPU: **subir la memoria asignada** sube automáticamente la CPU.',
        memoryTrick:
          'Más CPU en OCI Functions = subir **Memoria**. Variables sin recompilar = `fn config app/function`.'
      },
      {
        id: 'srv-apigw-usage-mtls',
        officialName: 'API Gateway: Usage Plans, Mutual TLS (mTLS) & Response Caching',
        emoji: '🎟️',
        tags: ['usage plans', 'mtls', 'api key', 'response caching', 'cuotas', 'api gateway'],
        kidExplanation:
          'Con **Usage Plans** puedes vender o repartir boletos (API Keys) con distintos límites: por ejemplo, Plan Gratis (100 llamadas al día) y Plan VIP (10,000 llamadas). Con **mTLS** tanto el cliente como el servidor muestran su certificado digital secreto antes de hablar.',
        analogy:
          'Usage Plans son las pulseras del parque: pulsera verde (3 juegos al día) vs. pulsera dorada (juegos ilimitados). mTLS es un saludo secreto de dos vías donde ambos amigos muestran su insignia antes de abrir la puerta.',
        deepDive:
          '**Usage Plans** asocian *entitlements* (límites de tasa y cuotas por segundo/minuto/hora/día/mes) con *subscribers* identificados por un **Client/API Key** (en header o query param). **Mutual TLS (mTLS)** exige validación mutua de certificados X.509 entre cliente y Gateway para entornos Zero-Trust. **Response Caching** almacena respuestas repetitivas (GET) para bajar latencia y costo en Functions/OKE.',
        examTrap:
          'Trampa clásica: confundir Rate Limiting global con **Usage Plans**. Si el escenario pide dar cuotas diferentes por cliente/suscriptor (ej. Tier Gold vs Tier Silver usando API Keys), la respuesta exacta es **API Gateway Usage Plans**.',
        memoryTrick:
          'Cuotas distintas por cliente/tier con API Key = **Usage Plans**. Doble certificado cliente+servidor = **mTLS**.'
      }
    ],
    quiz: [
      {
        id: 'q3-1',
        question:
          'Una OCI Function de pagos sufre latencia alta en la primera invocación tras periodos inactivos (*cold starts*) y necesitas garantizar respuesta instantánea ante picos repentinos. ¿Qué debes habilitar?',
        options: [
          'Aumentar el timeout de la función a 300 segundos',
          'Habilitar Provisioned Concurrency en la función',
          'Mover el archivo func.yaml a Object Storage',
          'Cambiar el API Gateway a Stock Response'
        ],
        correctIndex: 1,
        explanation:
          '¡Trampa superada! Provisioned Concurrency mantiene instancias de ejecución pre-inicializadas ("calientes") listas para responder sin sufrir cold starts.'
      },
      {
        id: 'q3-2',
        question:
          '¿Qué hace exactamente el comando `fn deploy --app mi-app` de la CLI de Fn Project en OCI Functions?',
        options: [
          'Solo sube el archivo func.yaml sin crear contenedor',
          'Construye la imagen Docker, la sube a OCIR y registra/actualiza la función en OCI Functions en un solo paso',
          'Crea un clúster completo de OKE con 3 nodos',
          'Invoca la función sin guardarla'
        ],
        correctIndex: 1,
        explanation:
          '¡Exacto! `fn deploy` hace todo el flujo completo (build + push a OCIR + registro en la aplicación de OCI Functions) de una sola vez.'
      },
      {
        id: 'q3-3',
        question:
          'Configuras un OCI API Gateway para validar un token JWT, transformar el JSON de entrada y enviar la petición a una OCI Function. ¿Qué tipo de backend debes usar en la ruta?',
        options: [
          'HTTP_BACKEND apuntando a la IP pública de la función',
          'ORACLE_FUNCTIONS_BACKEND apuntando al OCID de la función',
          'STOCK_RESPONSE_BACKEND',
          'KAFKA_STREAM_BACKEND'
        ],
        correctIndex: 1,
        explanation:
          '¡Muy bien! API Gateway se integra nativamente con OCI Functions mediante `ORACLE_FUNCTIONS_BACKEND`, además de aplicar políticas JWT y transformación de payloads.'
      },
      {
        id: 'q3-4',
        question:
          'Creaste una regla en OCI Events para disparar una Function cada vez que se suba un archivo a un bucket de Object Storage, pero la función nunca se ejecuta aunque las políticas IAM están bien. ¿Qué paso crítico suele faltar?',
        options: [
          'Activar la opción "Emit Object Events" en el bucket de Object Storage',
          'Instalar Flannel CNI en el bucket',
          'Crear un Auth Token de OCIR',
          'Activar CORS en el bucket'
        ],
        correctIndex: 0,
        explanation:
          '¡Ojo clínico! Por defecto los buckets de Object Storage NO emiten eventos; debes habilitar explícitamente "Emit Object Events" para que OCI Events reciba `ObjectCreate`.'
      },
      {
        id: 'q3-5',
        question:
          'Un sistema de pedidos necesita que cada mensaje sea procesado y confirmado (ACK) de forma independiente por un worker, con Visibility Timeout si el worker se cae y una Dead-Letter Queue para mensajes fallidos. ¿Qué servicio eliges?',
        options: ['OCI Streaming', 'OCI Queue', 'OCI Notifications', 'OCI Events'],
        correctIndex: 1,
        explanation:
          '¡Exacto! ACK individual + Visibility Timeout + DLQ son las señas de identidad exclusivas de **OCI Queue**.'
      },
      {
        id: 'q3-6',
        question:
          'Necesitas ingerir millones de eventos de sensores IoT por segundo, conservarlos por 5 días para que dos equipos distintos los lean de forma independiente y usar clientes compatibles con Apache Kafka. ¿Qué servicio eliges?',
        options: ['OCI Queue', 'OCI Notifications', 'OCI Streaming', 'OCI API Gateway'],
        correctIndex: 2,
        explanation:
          '¡Súper! OCI Streaming es compatible con Kafka, soporta retención hasta 7 días y permite múltiples Consumer Groups con Cursors independientes.'
      }
    ]
  },
  {
    id: 'testing-securing',
    number: 4,
    domainName: 'Testing & Securing Cloud Native Applications',
    worldTitle: 'Fortaleza de los Candados Secretos',
    weight: 13,
    emoji: '🛡️',
    badgeName: 'Medalla Escudo de Oro',
    badgeEmoji: '🔐',
    accent: '#ec4899',
    accentSoft: '#fce7f3',
    gradient: 'linear-gradient(135deg, #db2777 0%, #f472b6 100%)',
    summary:
      'Aprende a probar apps distribuidas, desplegar sin caídas y proteger contraseñas, llaves KMS y permisos sin hardcodear jamás una credencial.',
    concepts: [
      {
        id: 'sec-testing',
        officialName: 'Cloud-Native Testing Strategies (Unit, Integration, Contract & Chaos)',
        emoji: '🧪',
        tags: ['unit testing', 'integration', 'contract testing', 'chaos engineering', 'load testing'],
        kidExplanation:
          'Antes de publicar, pruebas tu app por niveles: Unit Tests (cada pieza sola), Integration Tests (varias piezas juntas), Contract Tests (que dos microservicios sigan entendiendo el mismo mensaje) y Chaos Testing (apagar algo a propósito para ver si tu app sobrevive).',
        analogy:
          'Antes de volar un cohete de papel, revisas las alas (Unit), lo lanzas en tu cuarto (Integration), confirmas que cabe en la caja (Contract) y pruebas si vuela frente a un ventilador (Chaos).',
        deepDive:
          'En microservicios, **Consumer-Driven Contract Testing** (ej. Pact) evita tener que levantar 20 microservicios a la vez para probar si un cambio en una API rompe a sus consumidores. **Chaos Engineering** inyecta fallos controlados (latencia, matar Pods, simular caída de un AD) para verificar *self-healing* y *circuit breakers*. En CI/CD se combina con análisis estático de seguridad (SAST) y escaneo de vulnerabilidades en imágenes de contenedores.',
        examTrap:
          'Trampa clásica: confundir Contract Testing con Load Testing. Contract Testing valida el formato/esquema de mensajes entre productor y consumidor de una API; Load/Stress Testing mide rendimiento bajo tráfico alto.',
        memoryTrick:
          'Acuerdo de formato entre microservicios = Contract Testing. Romper a propósito para probar resiliencia = Chaos Testing.'
      },
      {
        id: 'sec-deploy-patterns',
        officialName: 'Safe Deployment Patterns: Rolling, Blue/Green & Canary',
        emoji: '🐤',
        tags: ['blue/green', 'canary', 'rolling update', 'rollback', 'zero downtime'],
        kidExplanation:
          '**Rolling** cambia contenedores uno por uno. **Blue/Green** tiene dos versiones completas listas y cambia todo el tráfico de golpe (con vuelta atrás instantánea). **Canary** deja que solo un 5–10% de usuarios pruebe la novedad primero antes de abrirla a todos.',
        analogy:
          'Canary es darle a probar una galleta nueva a 2 amigos antes de hornear 100. Blue/Green es tener dos escenarios montados y solo mover el reflector en 1 segundo.',
        deepDive:
          'Comparativa de examen: **Rolling Update** (por defecto en Kubernetes Deployments): no duplica infraestructura, pero durante unos minutos conviven v1 y v2 y el rollback toma tiempo. **Blue/Green**: costo temporal doble de recursos, pero *cutover* y *rollback* instantáneos en el Load Balancer/Ingress. **Canary**: reduce el radio de impacto (*blast radius*) enviando un porcentaje pequeño de tráfico real y midiendo métricas de error/latencia antes de promover al 100%.',
        examTrap:
          'Trampa clásica: si el requisito dice "rollback instantáneo sin mezclar versiones de usuarios" -> **Blue/Green**. Si dice "probar la nueva versión con un 5% de usuarios reales primero" -> **Canary**.',
        memoryTrick:
          'Poco % de tráfico para probar = **Canary**. Dos entornos completos + switch/rollback instantáneo = **Blue/Green**.'
      },
      {
        id: 'sec-iam-dynamic',
        officialName: 'OCI IAM: Policies, Dynamic Groups & Least Privilege',
        emoji: '🪪',
        tags: ['iam', 'policies', 'dynamic groups', 'matching rules', 'least privilege'],
        kidExplanation:
          'Las **Policies** dicen quién puede hacer qué en OCI dando solo el permiso mínimo necesario. Un **Dynamic Group** agrupa recursos (como Functions o instancias) automáticamente usando reglas (Matching Rules) para darles permisos sin ser personas.',
        analogy:
          'Un Dynamic Group es una regla del club que dice: "Cualquier robot que viva en el cuarto Azul puede entrar a la bodega", sin tener que escribir el nombre de cada robot a mano.',
        deepDive:
          'Sintaxis de Matching Rule en Dynamic Group para Functions: `ALL {resource.type = \'fnfunc\', resource.compartment.id = \'<compartment-ocid>\'}`. Verbos IAM ordenados de menor a mayor permiso: `inspect` (listar sin metadatos sensibles) < `read` (leer contenido) < `use` (usar recursos existentes, ej. invocar funciones) < `manage` (control total, crear y borrar). Ejemplo para leer secretos de Vault: `Allow dynamic-group my-fn-dg to read secret-bundles in compartment app-comp`.',
        examTrap:
          'Trampa clásica: dar permiso `read secrets` en lugar de `read secret-bundles` cuando una app necesita leer el **contenido real** de un secreto en OCI Vault. `secrets` es solo la metadata; el valor real vive en **`secret-bundles`**.',
        memoryTrick:
          'Verbos IAM: `inspect < read < use < manage`. Leer valor real de un secreto en Vault = `read secret-bundles`.'
      },
      {
        id: 'sec-principals',
        officialName: 'Instance Principals, Resource Principals & OKE Workload Identity',
        emoji: '🔑',
        tags: ['resource principal', 'instance principal', 'workload identity', 'sin credenciales'],
        kidExplanation:
          '¡Nunca escribas llaves API ni contraseñas en tu código! Si tu app corre en una VM usa **Instance Principal**; si corre en una OCI Function usa **Resource Principal**; si corre en un Pod específico de OKE usa **Workload Identity**. Así OCI reconoce a tu app automáticamente.',
        analogy:
          'En lugar de cargar un papelito peligroso con la contraseña de la bóveda, tu robot tiene un gafete mágico cosido al pecho que las puertas de Oracle reconocen solas.',
        deepDive:
          'En el SDK de OCI dentro de una Function usas `oci.auth.signers.get_resource_principals_signer()` (sin archivo `~/.oci/config` ni API keys). En OKE, **Workload Identity** (disponible en Enhanced Clusters) permite asignar una identidad IAM granular a un **Kubernetes ServiceAccount / Pod individual**, mucho más seguro que dar un Instance Principal gigante a todo el Worker Node (que daría los mismos permisos a todos los Pods del nodo).',
        examTrap:
          'Trampa clásica: en OKE, si un escenario pide dar permisos IAM a UN solo Pod sin que los demás Pods del mismo Worker Node hereden ese permiso, la respuesta es **OKE Workload Identity**, no Instance Principal del nodo.',
        memoryTrick:
          'VM -> Instance Principal | OCI Function -> Resource Principal | Pod individual en OKE -> Workload Identity.'
      },
      {
        id: 'sec-vault',
        officialName: 'OCI Vault: KMS Master Keys (HSM vs Software) & Secrets',
        emoji: '🏦',
        tags: ['vault', 'kms', 'secrets', 'hsm', 'envelope encryption', 'rotación'],
        kidExplanation:
          'OCI Vault es una caja fuerte blindada. Guarda **Master Encryption Keys** (llaves para cifrar datos, que pueden vivir en hardware súper seguro HSM o en Software) y **Secrets** (contraseñas de BD o API keys que tu app lee en tiempo de ejecución y se pueden rotar sin recompilar).',
        analogy:
          'Es la bóveda de un banco con puerta de acero (HSM): nadie guarda contraseñas debajo del colchón (en el código ni en `func.yaml`); todos las guardan en OCI Vault.',
        deepDive:
          'Tipos de protección de llaves en OCI Vault: **HSM** (FIPS 140-2 Level 3; la llave nunca sale del hardware) y **Software** (puede exportarse/procesarse en servidor). OCI usa **Envelope Encryption**: la Master Encryption Key (MEK) cifra una Data Encryption Key (DEK), y la DEK cifra tus datos. Los **Secrets** soportan versiones (`CURRENT`, `PENDING`, `DEPRECATED`) y rotación automática, y tu app los recupera vía OCI Secrets API usando `secret-bundles`.',
        examTrap:
          'Trampa clásica: guardar contraseñas en `func.yaml` codificadas en Base64 creyendo que es seguro. Base64 NO es cifrado (cualquiera lo decodifica en 1 segundo). Las credenciales siempre van a **OCI Vault Secrets**.',
        memoryTrick:
          'Base64 NO es seguridad -> siempre **OCI Vault Secrets** + **Resource Principal** + `read secret-bundles`.'
      },
      {
        id: 'sec-image-network',
        officialName: 'OCIR Image Signing, Vulnerability Scanning & NSGs vs. Security Lists',
        emoji: '🕵️',
        tags: ['image signing', 'ocir', 'vulnerability scanning', 'nsg', 'security list'],
        kidExplanation:
          'Puedes firmar tus imágenes en OCIR con llaves asimétricas de OCI Vault para que OKE bloquee cualquier imagen alterada. Además, OCIR puede escanear vulnerabilidades automáticamente. En la red, las Security Lists aplican a toda la subnet, mientras los NSGs aplican solo a recursos específicos.',
        analogy:
          'Image Signing es el sello de cera real en una carta para probar que nadie la cambió. Un NSG es un guardaespaldas personal para un recurso; una Security List es la reja de toda la cuadra.',
        deepDive:
          'Image Verification en OKE: (1) Creas una llave asimétrica (RSA/ECDSA) en OCI Vault, (2) Firmas la imagen en OCIR con `oci artifacts container image-signature sign-and-upload`, (3) Habilitas **Image Verification Policy** en el clúster OKE apuntando a esa llave KMS. Si alguien intenta desplegar una imagen sin firma válida, OKE rechaza el Pod automáticamente. **OCI Vulnerability Scanning Service** analiza imágenes en OCIR en busca de CVEs conocidos.',
        examTrap:
          'Trampa clásica: intentar firmar imágenes de OCIR con una llave simétrica (AES). La firma digital de imágenes en OCI Vault requiere una llave **asimétrica (RSA o ECDSA)**.',
        memoryTrick:
          'Image Signing = Llave **asimétrica** en OCI Vault + Image Verification en OKE. Firewall granular = **NSG**.'
      },
      {
        id: 'sec-vault-types-mesh',
        officialName: 'Virtual Private Vault vs. Default Vault & OCI Service Mesh (Zero-Trust mTLS)',
        emoji: '🏰',
        tags: ['virtual private vault', 'default vault', 'service mesh', 'mtls', 'zero-trust'],
        kidExplanation:
          'En OCI Vault puedes usar una bóveda compartida (**Default Vault**) o rentar una bóveda física exclusiva solo para ti (**Virtual Private Vault**). Y dentro de OKE, un **Service Mesh** pone guardias invisibles (sidecars) junto a cada microservicio para cifrar todo con **mTLS** automáticamente sin cambiar tu código.',
        analogy:
          'Default Vault es una caja de seguridad dentro de un banco compartido; Virtual Private Vault es tener tu propio edificio de banco con candado único. Service Mesh es darle a cada microservicio un traductor con chaleco antibalas que cifra cada carta.',
        deepDive:
          '**Default Vault** aloja llaves en una partición HSM compartida con otros clientes (se paga por llave). **Virtual Private Vault** ofrece una partición HSM física **dedicada y aislada** para un solo cliente (requerido por cumplimiento estricto de bancos/gobierno). En microservicios en OKE, un **Service Mesh** (como Istio / OCI Service Mesh) inyecta proxies sidecar (Envoy) que automatizan **mTLS**, *traffic shifting* (Canary), *retries*, *circuit breaking* y telemetría sin tocar el código de negocio.',
        examTrap:
          'Trampa clásica: cuando el examen exige "aislamiento físico en una partición HSM dedicada exclusivamente a tu organización", la respuesta es **Virtual Private Vault**, NO Default Vault.',
        memoryTrick:
          'Partición HSM dedicada exclusiva = **Virtual Private Vault**. mTLS automático + Canary sin tocar código en OKE = **Service Mesh**.'
      }
    ],
    quiz: [
      {
        id: 'q4-1',
        question:
          'Una OCI Function necesita leer la contraseña de una base de datos guardada en OCI Vault sin incluir llaves ni credenciales en el código. ¿Qué combinación es la correcta?',
        options: [
          'Guardar la contraseña en Base64 dentro de `func.yaml`',
          'Configurar Resource Principal + Dynamic Group + IAM Policy con `read secret-bundles` y usar el OCI SDK en tiempo de ejecución',
          'Incluir el archivo `~/.oci/config` dentro de la imagen Docker',
          'Usar OCI Notifications para enviar la contraseña por correo a la función'
        ],
        correctIndex: 1,
        explanation:
          '¡10/10! Resource Principal + Dynamic Group + `read secret-bundles` es el patrón de oro del examen 1Z0-1084 para secretos en OCI Functions.'
      },
      {
        id: 'q4-2',
        question:
          'En un clúster OKE corren 10 microservicios diferentes en el mismo Worker Node, pero SOLO el Pod de facturación debe tener permiso para leer un bucket de Object Storage. ¿Qué mecanismo usas?',
        options: [
          'Instance Principal asignado a todo el Worker Node',
          'OKE Workload Identity asignado al ServiceAccount del Pod de facturación',
          'Hacer público el bucket de Object Storage',
          'Compartir el Auth Token en un ConfigMap'
        ],
        correctIndex: 1,
        explanation:
          '¡Excelente! Workload Identity otorga permisos IAM a nivel de Pod individual (mínimo privilegio), evitando que los otros 9 Pods del nodo hereden ese acceso.'
      },
      {
        id: 'q4-3',
        question:
          'Necesitas desplegar la versión 2 de tu app con posibilidad de volver instantáneamente a la versión 1 en caso de error, sin mezclar usuarios entre ambas versiones. ¿Qué estrategia de despliegue eliges?',
        options: ['Rolling Update', 'Blue/Green Deployment', 'Recreate', 'Chaos Testing'],
        correctIndex: 1,
        explanation:
          '¡Correcto! Blue/Green mantiene dos entornos completos y hace el cambio (y el rollback) de forma instantánea en el balanceador de carga.'
      },
      {
        id: 'q4-4',
        question:
          '¿Qué tipo de llave debes crear en OCI Vault para firmar imágenes de contenedores en OCIR y verificar su autenticidad antes de ejecutarlas en OKE?',
        options: [
          'Una llave simétrica AES de 128 bits',
          'Una llave asimétrica (RSA o ECDSA) en OCI Vault',
          'Un Auth Token de usuario',
          'Una contraseña en texto plano en un ConfigMap'
        ],
        correctIndex: 1,
        explanation:
          '¡Crack! La firma y verificación criptográfica de imágenes en OCIR/OKE requiere llaves asimétricas (RSA o ECDSA) en OCI Vault.'
      },
      {
        id: 'q4-5',
        question:
          'Dos equipos mantienen microservicios distintos y quieren comprobar automáticamente en CI/CD que un cambio en la respuesta JSON del servicio de Inventario no rompa al servicio de Pedidos sin levantar todo el entorno. ¿Qué tipo de prueba usan?',
        options: ['Contract Testing', 'Chaos Engineering', 'Manual UI Testing', 'Penetration Testing'],
        correctIndex: 0,
        explanation:
          '¡Exacto! Contract Testing valida el "contrato" (esquema de peticiones y respuestas) entre microservicios productor y consumidor.'
      },
      {
        id: 'q4-6',
        question:
          '¿Cuál es la diferencia clave entre una Security List y un Network Security Group (NSG) en OCI?',
        options: [
          'Las Security Lists aplican a todos los recursos de una subnet; los NSGs aplican solo a los recursos específicos que tú asignes',
          'Los NSGs solo bloquean tráfico HTTPS',
          'Las Security Lists reemplazan a IAM Policies',
          'No existe ninguna diferencia entre ambos'
        ],
        correctIndex: 0,
        explanation:
          '¡Súper! Los NSGs son guardaespaldas individuales por recurso (o por Pod en VCN-Native OKE), mientras que las Security Lists son reglas para toda la subnet.'
      }
    ]
  },
  {
    id: 'monitoring-troubleshooting',
    number: 5,
    domainName: 'Monitoring & Troubleshooting Cloud Native Apps',
    worldTitle: 'Observatorio de los Detectives',
    weight: 10,
    emoji: '🔭',
    badgeName: 'Medalla Lupa Maestra',
    badgeEmoji: '🔍',
    accent: '#10b981',
    accentSoft: '#d1fae5',
    gradient: 'linear-gradient(135deg, #059669 0%, #34d399 100%)',
    summary:
      'Domina los 3 pilares de la observabilidad en OCI (Logs, Métricas y Trazas), mueve datos con Service Connector Hub y resuelve fallos reales del examen.',
    concepts: [
      {
        id: 'obs-logging',
        officialName: 'OCI Logging: Service Logs, Custom Logs & Audit Logs',
        emoji: '📓',
        tags: ['logging', 'service logs', 'custom logs', 'audit logs', 'log groups', 'fluentd'],
        kidExplanation:
          'OCI Logging reúne todos los diarios de tu nube en **Log Groups**: **Service Logs** (de API Gateway, Functions, Object Storage), **Custom Logs** (los mensajes de tu propio código o contenedores) y **Audit Logs** (quién creó, cambió o borró un recurso en OCI).',
        analogy:
          'Es el cuaderno de bitácora de un detective donde queda anotada cada llamada de tus servicios, los diarios de tus apps y las cámaras de seguridad de quién abrió cada puerta.',
        deepDive:
          'OCI Logging está basado en **Fluentd** y usa el estándar abierto CloudEvents para estructurar registros. Los **Audit Logs** están activados automáticamente y no se pueden desactivar (retención por defecto 365 días). Para ver `print()` o `console.log()` de una OCI Function en OCI Logging, debes habilitar los **Invocation Logs** en la Application de Functions. Para contenedores en OKE se usa el Unified Monitoring Agent o Fluentd/Fluent Bit.',
        examTrap:
          'Trampa clásica: desplegar una OCI Function, ejecutar `console.log()` y no ver nada en OCI Logging. Debes habilitar explícitamente el **Service Log (Invocation Logs)** a nivel de la Application de OCI Functions.',
        memoryTrick:
          '¿Quién borró/cambió algo en OCI? Audit Logs. ¿Logs de API GW/Functions? Service Logs. ¿Logs de tu app/OS? Custom Logs.'
      },
      {
        id: 'obs-monitoring',
        officialName: 'OCI Monitoring: Metrics, MQL & Alarms',
        emoji: '📊',
        tags: ['monitoring', 'metrics', 'mql', 'alarms', 'notifications', 'throttling'],
        kidExplanation:
          'OCI Monitoring mide la salud de tus apps con números en tiempo real (CPU, errores, invocaciones, latencia). Puedes escribir fórmulas con **MQL** (Monitoring Query Language) y crear **Alarmas** que avisen a OCI Notifications si algo se pasa del límite.',
        analogy:
          'Es el tablero de un auto de carreras: te muestra la velocidad y temperatura del motor, y enciende una sirena (Alarma -> Notifications) si se recalienta.',
        deepDive:
          'Conceptos clave: **Namespaces** (ej. `oci_faas` para Functions, `oci_apigateway` para API Gateway), **Dimensions** (filtros por recurso/app) y **MQL** (ej. `FunctionErrors[1m].sum() > 5`). Las **Alarms** evalúan consultas MQL y disparan destinos en **OCI Notifications** (email, Slack, PagerDuty, HTTPS o una OCI Function para auto-remediación) u OCI Streaming.',
        examTrap:
          'Trampa clásica: pensar que OCI Monitoring envía correos electrónicos directamente sin pasar por otro servicio. Las Alarmas de Monitoring siempre publican a un Topic de **OCI Notifications** (o Streaming), y las suscripciones del Topic envían el correo/Slack.',
        memoryTrick:
          'Números en el tiempo + fórmulas MQL + Alarmas -> OCI Notifications = **OCI Monitoring**.'
      },
      {
        id: 'obs-apm',
        officialName: 'OCI Application Performance Monitoring (APM) & OpenTelemetry',
        emoji: '🧵',
        tags: ['apm', 'distributed tracing', 'opentelemetry', 'spans', 'traces', 'rum'],
        kidExplanation:
          'Cuando una petición pasa por API Gateway y 5 microservicios y tarda 8 segundos, **OCI APM** usa **Distributed Tracing** (compatible con OpenTelemetry) para seguir el hilo completo (**Trace**) y ver exactamente qué paso (**Span**) fue el culpable de la lentitud.',
        analogy:
          'Es ponerle un rastreador GPS a una pizza desde que la amasan hasta tu puerta: así sabes si se tardó en el horno, en la caja o en el semáforo.',
        deepDive:
          'OCI APM soporta estándares abiertos (**OpenTelemetry**, Zipkin, Jaeger). Un **Trace** representa el viaje completo de una petición extremo a extremo; cada operación dentro de ese viaje (una llamada HTTP, una consulta SQL, una OCI Function) es un **Span** con un `Trace ID` compartido. También incluye **Real User Monitoring (RUM)** para medir experiencia en navegador y **Synthetic Monitoring** para pruebas periódicas desde múltiples ubicaciones.',
        examTrap:
          'Trampa clásica: elegir OCI Logging cuando la pregunta pide específicamente rastrear latencia extremo a extremo con `Traces` y `Spans` a través de múltiples microservicios distribuidos. Eso es **OCI APM**.',
        memoryTrick:
          'Latencia entre múltiples microservicios + Traces + Spans + OpenTelemetry = **OCI APM**.'
      },
      {
        id: 'obs-connector-hub',
        officialName: 'OCI Service Connector Hub',
        emoji: '🔀',
        tags: ['service connector hub', 'logs', 'streaming', 'object storage', 'archivar', 'tasks'],
        kidExplanation:
          'Service Connector Hub es una tubería automática que mueve datos de un servicio fuente (como Logging, Monitoring, Queue o Streaming) hacia un destino (como Object Storage para guardarlos barato, Functions para transformarlos o Monitoring), ¡sin escribir servidores ni scripts!',
        analogy:
          'Es un tobogán automático que lleva tus cuadernos de notas (Logs) directo a una bodega gigante y barata (Object Storage) mientras un filtro separa solo las páginas importantes.',
        deepDive:
          'Arquitectura: **Source** (Logging, Streaming, Monitoring, Queue) -> **Optional Task** (filtrar logs o transformar con una OCI Function) -> **Target** (Object Storage, Streaming, Functions, Logging Analytics, Monitoring, Notifications). Caso clásico de examen: archivar logs a largo plazo en Object Storage o enviar logs de error a una OCI Function/Notifications.',
        examTrap:
          'Trampa clásica: construir un cron job manual en Compute para copiar logs de OCI Logging hacia Object Storage. OCI tiene un servicio gestionado sin código hecho exactamente para eso: **OCI Service Connector Hub**.',
        memoryTrick:
          'Mover/archivar automáticamente Logs, Streams o Métricas hacia Object Storage/Functions/Notifications = **Service Connector Hub**.'
      },
      {
        id: 'obs-troubleshooting',
        officialName: 'Guía Maestra de Troubleshooting en el Examen 1Z0-1084-26',
        emoji: '🔧',
        tags: ['troubleshooting', 'imagepullbackoff', 'crashloopbackoff', '401', '403', '502', 'kubectl'],
        kidExplanation:
          'Todo buen detective tiene su tabla rápida de pistas: `ImagePullBackOff` = falta llave de OCIR o tag mal escrito; `CrashLoopBackOff` = tu app arranca y se cae por error de código/config; `401/403` = falta Dynamic Group o IAM Policy; `502/504` en API GW = la Function tardó demasiado o no tiene permiso.',
        analogy:
          'Es la lista de chequeo de un mecánico experto: si el coche no arranca, primero ves la llave (IAM), luego la gasolina (NAT/Service Gateway) y luego el motor (`kubectl logs` y `kubectl describe`).',
        deepDive:
          'Comandos esenciales en OKE: `kubectl describe pod <pod>` (ve eventos como `ImagePullBackOff`, `Pending` por falta de CPU o fallo de PVC), `kubectl logs <pod> --previous` (ve el error exacto justo antes de que un Pod en `CrashLoopBackOff` muriera). En OCI Functions: error 404/403 al acceder a Vault/Object Storage = revisa el Dynamic Group y IAM Policy; timeout al llamar una API externa desde subnet privada = falta **NAT Gateway** o Security List de salida (egress).',
        examTrap:
          'Trampa clásica: ver un Pod en `CrashLoopBackOff` y revisar solo `imagePullSecrets`. `CrashLoopBackOff` significa que la imagen SÍ se descargó y arrancó, pero el proceso dentro falló (usa `kubectl logs <pod> --previous` para ver la excepción).',
        memoryTrick:
          'No descarga imagen = `ImagePullBackOff`. Arranca y muere = `CrashLoopBackOff` (`kubectl logs --previous`). Sin espacio en nodos = `Pending`.'
      }
    ],
    quiz: [
      {
        id: 'q5-1',
        question:
          'Una petición entra por API Gateway, atraviesa 5 microservicios en OKE y tarda 9 segundos. Necesitas ver exactamente qué microservicio o consulta SQL causó el retraso usando OpenTelemetry. ¿Qué servicio usas?',
        options: [
          'OCI Vault',
          'OCI Application Performance Monitoring (APM)',
          'OCI Audit Logs',
          'OCI Registry (OCIR)'
        ],
        correctIndex: 1,
        explanation:
          '¡Exacto! OCI APM con Distributed Tracing (Traces y Spans de OpenTelemetry) te muestra el mapa exacto del tiempo en cada microservicio.'
      },
      {
        id: 'q5-2',
        question:
          'Quieres archivar automáticamente todos los logs de tus OCI Functions desde OCI Logging hacia un bucket de Object Storage para auditoría de largo plazo sin mantener servidores. ¿Qué servicio configuras?',
        options: [
          'OCI Service Connector Hub',
          'OCI API Gateway',
          'Cluster Autoscaler',
          'OCI Bastion'
        ],
        correctIndex: 0,
        explanation:
          '¡Súper! Service Connector Hub mueve datos automáticamente desde Logging/Streaming hacia Object Storage sin escribir scripts ni mantener VMs.'
      },
      {
        id: 'q5-3',
        question:
          'Tu Pod en OKE descargó la imagen sin problema, pero entra en estado `CrashLoopBackOff`. ¿Qué comando te muestra el error exacto que ocurrió justo antes de que el contenedor se reiniciara?',
        options: [
          'docker login ocir.io',
          'kubectl logs <pod-name> --previous',
          'fn deploy --app mi-app',
          'oci vault secret list'
        ],
        correctIndex: 1,
        explanation:
          '¡Detective experto! `kubectl logs <pod> --previous` recupera la salida del contenedor anterior justo antes del crash.'
      },
      {
        id: 'q5-4',
        question:
          'Desplegaste una OCI Function con `console.log()` para depurar un error, pero no aparece ningún mensaje en OCI Logging. ¿Qué debes habilitar?',
        options: [
          'Los Invocation Logs (Service Logs) a nivel de la Application de OCI Functions',
          'Un Internet Gateway en la subnet privada',
          'Un Auth Token en OCIR',
          'Provisioned Concurrency'
        ],
        correctIndex: 0,
        explanation:
          '¡Bien visto! Los logs de ejecución de OCI Functions deben habilitarse explícitamente como Service Logs en la Application.'
      },
      {
        id: 'q5-5',
        question:
          'Quieres recibir un mensaje en Slack cada vez que la tasa de errores de tu API Gateway supere 10 errores por minuto. ¿Qué dos servicios de OCI conectas?',
        options: [
          'OCI Monitoring (Alarma MQL) + OCI Notifications (Topic con suscripción Slack)',
          'OCI Vault + OCI Queue',
          'OCI Streaming + OCIR',
          'OCI DevOps + OCI File Storage'
        ],
        correctIndex: 0,
        explanation:
          '¡Perfecto! OCI Monitoring evalúa la métrica con MQL y dispara una Alarma hacia un Topic de OCI Notifications suscrito a Slack.'
      },
      {
        id: 'q5-6',
        question:
          'Un administrador necesita saber exactamente qué usuario eliminó un Deployment de API Gateway ayer a las 3:00 PM. ¿Qué tipo de log en OCI Logging contiene esta información automáticamente?',
        options: ['Custom Logs', 'Audit Logs', 'Kubernetes Pod stdout', 'APM Synthetic Logs'],
        correctIndex: 1,
        explanation:
          '¡Exacto! Los Audit Logs registran automáticamente todas las llamadas a las APIs de control de OCI (quién creó, modificó o borró cada recurso).'
      }
    ]
  }
];

export const ENGLISH_EXAM_QUESTIONS = [
  {
    id: 'en-01',
    domain: 'Testing & Securing',
    questionEn:
      'An Oracle Function needs to connect to an external database using a password stored in OCI Vault. Following OCI security best practices, how should the function retrieve the secret without hardcoding credentials?',
    questionEs:
      'Una Oracle Function necesita conectarse a una base de datos externa usando una contraseña guardada en OCI Vault. Siguiendo las mejores prácticas de seguridad de OCI, ¿cómo debe obtener el secreto sin escribir credenciales en el código?',
    optionsEn: [
      'Encode the database password in Base64 and store it inside func.yaml.',
      'Enable Resource Principals, add the function to a Dynamic Group with an IAM policy granting `read secret-bundles`, and fetch the secret via the OCI SDK at runtime.',
      'Bundle the ~/.oci/config file and private API signing key inside the Docker image.',
      'Route the database traffic through OCI Notifications so it injects the password automatically.'
    ],
    optionsEs: [
      'Codificar la contraseña en Base64 y guardarla dentro de func.yaml.',
      'Habilitar Resource Principals, agregar la función a un Dynamic Group con una política IAM `read secret-bundles` y leer el secreto con el SDK de OCI en tiempo de ejecución.',
      'Empaquetar el archivo ~/.oci/config y la llave privada API dentro de la imagen Docker.',
      'Enviar el tráfico de la base de datos por OCI Notifications para que inyecte la contraseña automáticamente.'
    ],
    correctIndex: 1,
    explanationEn:
      'Resource Principals allow OCI Functions to authenticate natively without static credentials. Granting `read secret-bundles` to the Dynamic Group lets the SDK read the actual secret payload from OCI Vault.',
    explanationEsKid:
      '¡Exacto! Resource Principal es el gafete mágico de tu función. Con un Dynamic Group + permiso `read secret-bundles`, tu función abre la caja fuerte (OCI Vault) sin llevar contraseñas escritas en el código.'
  },
  {
    id: 'en-02',
    domain: 'Containerization & OKE',
    questionEn:
      'You are designing an Oracle Kubernetes Engine (OKE) cluster where individual Pods must receive real IP addresses from your VCN subnet so you can apply OCI Network Security Groups (NSGs) directly per Pod. Which networking option should you select?',
    questionEs:
      'Estás diseñando un clúster de Oracle Kubernetes Engine (OKE) donde cada Pod individual debe recibir una IP real de tu subnet VCN para poder aplicar OCI Network Security Groups (NSGs) directamente por Pod. ¿Qué opción de red debes elegir?',
    optionsEn: [
      'Flannel CNI Overlay Networking',
      'VCN-Native Pod Networking',
      'OCI Service Gateway without CNI',
      'NodePort-only Cluster Networking'
    ],
    optionsEs: [
      'Red Overlay Flannel CNI',
      'VCN-Native Pod Networking',
      'OCI Service Gateway sin CNI',
      'Red de clúster solo con NodePort'
    ],
    correctIndex: 1,
    explanationEn:
      'VCN-Native Pod Networking assigns real VCN subnet IPs to each Pod, eliminating overlay encapsulation overhead and enabling per-Pod NSGs and Security Lists.',
    explanationEsKid:
      '¡Muy bien! Con VCN-Native cada Pod recibe su propio teléfono real de la ciudad (IP de VCN), así le puedes poner un guardaespaldas (NSG) individual. Flannel usa extensiones internas.'
  },
  {
    id: 'en-03',
    domain: 'Serverless Technologies',
    questionEn:
      'A latency-sensitive Oracle Function experiences slow response times on its first invocation after being idle (cold starts). How should you ensure warm instances are always ready to handle sudden traffic spikes?',
    questionEs:
      'Una Oracle Function sensible a la latencia sufre respuestas lentas en su primera invocación tras estar inactiva (cold starts). ¿Cómo aseguras que haya instancias calientes siempre listas para picos repentinos?',
    optionsEn: [
      'Increase the function execution timeout to 300 seconds.',
      'Enable Provisioned Concurrency on the Oracle Function.',
      'Switch the function runtime to a larger Docker base image.',
      'Configure an OCI Queue Dead-Letter Queue in front of the function.'
    ],
    optionsEs: [
      'Aumentar el tiempo máximo de ejecución (timeout) a 300 segundos.',
      'Habilitar Provisioned Concurrency en la Oracle Function.',
      'Cambiar el runtime de la función a una imagen Docker base más pesada.',
      'Configurar una Dead-Letter Queue de OCI Queue delante de la función.'
    ],
    correctIndex: 1,
    explanationEn:
      'Provisioned Concurrency pre-initializes and maintains a pool of warm execution contexts in OCI Functions, eliminating cold-start latency during traffic spikes.',
    explanationEsKid:
      '¡Súper! Provisioned Concurrency mantiene el horno ya calientito y listo para hornear tu pizza sin esperar a que prenda desde frío (Cold Start).'
  },
  {
    id: 'en-04',
    domain: 'Containerization & OKE',
    questionEn:
      'A developer pushes a private container image to Oracle Cloud Infrastructure Registry (OCIR) and deploys it to OKE, but the Pods fail with `ImagePullBackOff`. What must be configured inside the Kubernetes manifest to pull from a private OCIR repository?',
    questionEs:
      'Un desarrollador sube una imagen privada a OCIR y la despliega en OKE, pero los Pods fallan con `ImagePullBackOff`. ¿Qué debe configurarse dentro del manifiesto de Kubernetes para descargar desde un repositorio privado de OCIR?',
    optionsEn: [
      'A `docker-registry` Kubernetes Secret containing a valid OCI Auth Token, referenced via `imagePullSecrets`.',
      'An OCI Internet Gateway attached to the Pod.',
      'A `livenessProbe` set to HTTP 200.',
      'An OCI API Gateway Stock Response.'
    ],
    optionsEs: [
      'Un Secret de Kubernetes tipo `docker-registry` con un OCI Auth Token válido, referenciado mediante `imagePullSecrets`.',
      'Un OCI Internet Gateway conectado al Pod.',
      'Una `livenessProbe` configurada en HTTP 200.',
      'Una Stock Response en OCI API Gateway.'
    ],
    correctIndex: 0,
    explanationEn:
      'Private OCIR repositories require authentication. In Kubernetes, you create a `docker-registry` secret with `<namespace>/<username>` and an Auth Token, then reference it in `spec.imagePullSecrets`.',
    explanationEsKid:
      '¡Exacto! Como el casillero (OCIR) es privado, Kubernetes necesita una copia de tu llave especial (Auth Token) guardada en `imagePullSecrets`.'
  },
  {
    id: 'en-05',
    domain: 'Serverless Technologies',
    questionEn:
      'You are configuring an OCI API Gateway deployment to validate OAuth2 JWT tokens, transform the request payload, and forward traffic to an Oracle Function. Which backend type must you configure in the route?',
    questionEs:
      'Estás configurando un Deployment de OCI API Gateway para validar tokens JWT de OAuth2, transformar el payload y reenviar el tráfico a una Oracle Function. ¿Qué tipo de backend debes configurar en la ruta?',
    optionsEn: [
      'HTTP_BACKEND using the function public IP address',
      'ORACLE_FUNCTIONS_BACKEND referencing the Function OCID',
      'STOCK_RESPONSE_BACKEND',
      'OCI_STREAMING_BACKEND'
    ],
    optionsEs: [
      'HTTP_BACKEND usando la dirección IP pública de la función',
      'ORACLE_FUNCTIONS_BACKEND referenciando el OCID de la función',
      'STOCK_RESPONSE_BACKEND',
      'OCI_STREAMING_BACKEND'
    ],
    correctIndex: 1,
    explanationEn:
      'OCI API Gateway supports native integration with Oracle Functions via `ORACLE_FUNCTIONS_BACKEND`, paired with JWT authentication and request transformation policies.',
    explanationEsKid:
      '¡Bien! Las funciones no tienen IP pública fija; API Gateway las llama usando su cédula (`OCID`) mediante `ORACLE_FUNCTIONS_BACKEND`.'
  },
  {
    id: 'en-06',
    domain: 'Serverless Technologies',
    questionEn:
      'A microservices order system requires consumers to explicitly acknowledge individual messages after processing, hide in-flight messages using a visibility timeout, and move repeatedly failing messages to a Dead-Letter Queue (DLQ). Which OCI service fits best?',
    questionEs:
      'Un sistema de pedidos con microservicios requiere que los consumidores confirmen (ACK) mensajes individuales tras procesarlos, oculten mensajes en vuelo con visibility timeout y muevan los mensajes que fallan repetidamente a una Dead-Letter Queue (DLQ). ¿Qué servicio de OCI encaja mejor?',
    optionsEn: [
      'OCI Streaming Service',
      'OCI Queue Service',
      'OCI Notifications Service',
      'OCI Events Service'
    ],
    optionsEs: [
      'OCI Streaming Service',
      'OCI Queue Service',
      'OCI Notifications Service',
      'OCI Events Service'
    ],
    correctIndex: 1,
    explanationEn:
      'OCI Queue is built for point-to-point asynchronous task queues with per-message acknowledgements, visibility timeouts, channels, and Dead-Letter Queues (DLQs).',
    explanationEsKid:
      '¡Exacto! Fila de pedidos + confirmación 1 a 1 + Visibility Timeout + DLQ siempre es **OCI Queue**.'
  },
  {
    id: 'en-07',
    domain: 'Serverless Technologies',
    questionEn:
      'An IoT platform must ingest millions of real-time telemetry events per second, retain data for 5 days so multiple independent consumer groups can replay it, and remain compatible with existing Apache Kafka clients. Which OCI service should you use?',
    questionEs:
      'Una plataforma IoT debe ingerir millones de eventos de telemetría por segundo en tiempo real, retener los datos 5 días para que varios grupos de consumidores independientes los lean y ser compatible con clientes Apache Kafka. ¿Qué servicio de OCI debes usar?',
    optionsEn: [
      'OCI Queue',
      'OCI Streaming',
      'OCI Notifications',
      'OCI Object Storage Archive'
    ],
    optionsEs: [
      'OCI Queue',
      'OCI Streaming',
      'OCI Notifications',
      'OCI Object Storage Archive'
    ],
    correctIndex: 1,
    explanationEn:
      'OCI Streaming is an append-only, partition-based, Kafka-compatible streaming platform with configurable retention (24h to 7 days) and independent cursors per consumer group.',
    explanationEsKid:
      '¡Súper! Río gigante de datos + compatible con Kafka + retención hasta 7 días = **OCI Streaming**.'
  },
  {
    id: 'en-08',
    domain: 'Serverless Technologies',
    questionEn:
      'You created an OCI Events rule to trigger an Oracle Function whenever a file is uploaded (`ObjectCreate`) to an Object Storage bucket, and all IAM policies are valid. However, the function never fires. What is the most likely missing step?',
    questionEs:
      'Creaste una regla de OCI Events para disparar una Oracle Function cada vez que se sube un archivo (`ObjectCreate`) a un bucket de Object Storage, y las políticas IAM están bien. Sin embargo, la función nunca se dispara. ¿Qué paso probablemente faltó?',
    optionsEn: [
      'Enabling "Emit Object Events" on the Object Storage bucket.',
      'Attaching a NAT Gateway to the bucket.',
      'Creating a Kafka Stream Pool.',
      'Configuring CORS on the bucket.'
    ],
    optionsEs: [
      'Activar la opción "Emit Object Events" en el bucket de Object Storage.',
      'Conectar un NAT Gateway al bucket.',
      'Crear un Stream Pool de Kafka.',
      'Configurar CORS en el bucket.'
    ],
    correctIndex: 0,
    explanationEn:
      'Object Storage buckets do not emit object-level events by default. You must explicitly enable "Emit Object Events" in the bucket settings.',
    explanationEsKid:
      '¡Trampa clásica! Si no enciendes el interruptor "Emit Object Events" en el bucket, el timbre de OCI Events nunca se entera de que llegó un archivo.'
  },
  {
    id: 'en-09',
    domain: 'Containerization & OKE',
    questionEn:
      'Multiple Pods scheduled across different OKE Worker Nodes must simultaneously read and write shared files (`ReadWriteMany`). Which OCI storage service should back the PersistentVolumeClaim?',
    questionEs:
      'Varios Pods programados en distintos Worker Nodes de OKE deben leer y escribir archivos compartidos simultáneamente (`ReadWriteMany`). ¿Qué servicio de almacenamiento de OCI debe respaldar el PersistentVolumeClaim?',
    optionsEn: [
      'OCI Block Volume (`oci-bv`)',
      'OCI File Storage Service (FSS)',
      'Local ephemeral NVMe storage',
      'OCI Vault'
    ],
    optionsEs: [
      'OCI Block Volume (`oci-bv`)',
      'OCI File Storage Service (FSS)',
      'Almacenamiento local efímero NVMe',
      'OCI Vault'
    ],
    correctIndex: 1,
    explanationEn:
      'OCI Block Volume only supports `ReadWriteOnce` (RWO). For shared `ReadWriteMany` (RWX) access across multiple Pods and nodes in OKE, use OCI File Storage Service (FSS).',
    explanationEsKid:
      '¡Correcto! Muchos Pods escribiendo a la vez (`RWX`) = pizarra compartida = **OCI File Storage (FSS)**.'
  },
  {
    id: 'en-10',
    domain: 'Containerization & OKE',
    questionEn:
      'During a traffic surge on OKE, the Horizontal Pod Autoscaler (HPA) creates additional Pods, but they remain stuck in `Pending` state due to insufficient CPU across existing nodes. What resolves this automatically?',
    questionEs:
      'Durante un pico de tráfico en OKE, el Horizontal Pod Autoscaler (HPA) crea más Pods, pero quedan atascados en estado `Pending` por falta de CPU en los nodos actuales. ¿Qué resuelve esto automáticamente?',
    optionsEn: [
      'Configuring the Kubernetes Cluster Autoscaler on the OKE node pool.',
      'Adding a `readinessProbe` to the Deployment.',
      'Enabling OCI Audit Logs.',
      'Switching the Service from ClusterIP to NodePort.'
    ],
    optionsEs: [
      'Configurar el Kubernetes Cluster Autoscaler en el node pool de OKE.',
      'Agregar una `readinessProbe` al Deployment.',
      'Habilitar OCI Audit Logs.',
      'Cambiar el Service de ClusterIP a NodePort.'
    ],
    correctIndex: 0,
    explanationEn:
      'Cluster Autoscaler watches for unschedulable `Pending` Pods and automatically provisions additional Worker Nodes within the node pool bounds.',
    explanationEsKid:
      '¡Genial! Si los meseros (Pods) ya no caben en el salón (`Pending`), el **Cluster Autoscaler** abre automáticamente un comedor nuevo (más Worker Nodes).'
  },
  {
    id: 'en-11',
    domain: 'Containerization & OKE',
    questionEn:
      'A developer builds a container image on an Apple Silicon (ARM64) laptop and pushes it to OCIR. When deployed to an OKE node pool running AMD64 (`x86_64`) shapes, the image pulls successfully but crashes immediately on startup. What error occurs?',
    questionEs:
      'Un desarrollador construye una imagen en una laptop Apple Silicon (ARM64) y la sube a OCIR. Al desplegarla en un node pool de OKE con nodos AMD64 (`x86_64`), la imagen se descarga bien pero falla inmediatamente al arrancar. ¿Qué error ocurre?',
    optionsEn: [
      'ImagePullBackOff',
      'Exec format error',
      '403 Forbidden',
      'Visibility timeout expired'
    ],
    optionsEs: [
      'ImagePullBackOff',
      'Exec format error',
      '403 Forbidden',
      'Visibility timeout expired'
    ],
    correctIndex: 1,
    explanationEn:
      'CPU architecture mismatches (ARM64 binary running on AMD64 CPU) fail at container execution with `Exec format error`, not during image pull.',
    explanationEsKid:
      '¡Ojo de águila! La lonchera sí se descargó, pero las piezas no encajan con el procesador del nodo (`Exec format error`).'
  },
  {
    id: 'en-12',
    domain: 'Serverless Technologies',
    questionEn:
      'What is the single Fn Project CLI command that builds a function container image, pushes it to OCIR, and updates the function inside an OCI Functions application?',
    questionEs:
      '¿Cuál es el único comando de la CLI de Fn Project que construye la imagen Docker de la función, la sube a OCIR y actualiza la función dentro de una aplicación de OCI Functions?',
    optionsEn: [
      'fn init --runtime node',
      'fn deploy --app <APP_NAME>',
      'fn invoke <APP_NAME> <FUNC_NAME>',
      'docker compose up -d'
    ],
    optionsEs: [
      'fn init --runtime node',
      'fn deploy --app <APP_NAME>',
      'fn invoke <APP_NAME> <FUNC_NAME>',
      'docker compose up -d'
    ],
    correctIndex: 1,
    explanationEn:
      '`fn deploy --app <APP_NAME>` automates the entire build, OCIR push, and OCI Functions registration workflow in one step.',
    explanationEsKid:
      '¡Exacto! `fn deploy --app` es el botón mágico 3-en-1: construye, sube a OCIR y publica tu función.'
  },
  {
    id: 'en-13',
    domain: 'Cloud Native Fundamentals',
    questionEn:
      'A microservice running inside a private VCN subnet needs to download external third-party packages from the public internet, while blocking any inbound connections initiated from the internet. Which VCN gateway should you attach to its Route Table?',
    questionEs:
      'Un microservicio que corre en una subnet privada de una VCN necesita descargar paquetes externos de internet, bloqueando cualquier conexión entrante desde internet. ¿Qué gateway debes agregar a su Route Table?',
    optionsEn: [
      'Internet Gateway',
      'NAT Gateway',
      'Service Gateway',
      'Local Peering Gateway'
    ],
    optionsEs: [
      'Internet Gateway',
      'NAT Gateway',
      'Service Gateway',
      'Local Peering Gateway'
    ],
    correctIndex: 1,
    explanationEn:
      'A NAT Gateway provides outbound-only internet connectivity for private subnets without assigning public IPs or allowing unsolicited inbound traffic.',
    explanationEsKid:
      '¡Perfecto! NAT Gateway es la puerta de una sola vía: tus apps privadas salen a internet, pero nadie de afuera puede entrar.'
  },
  {
    id: 'en-14',
    domain: 'Testing & Securing',
    questionEn:
      'Ten microservices share the same OKE Worker Node, but only the Payments Pod should have IAM permission to read a sensitive Object Storage bucket. Which feature enforces least privilege at the Pod level?',
    questionEs:
      'Diez microservicios comparten el mismo Worker Node de OKE, pero solo el Pod de Pagos debe tener permiso IAM para leer un bucket sensible de Object Storage. ¿Qué característica aplica mínimo privilegio a nivel de Pod?',
    optionsEn: [
      'Instance Principal attached to the Worker Node',
      'OKE Workload Identity bound to the Payments ServiceAccount',
      'Making the bucket public with a pre-authenticated request',
      'Storing an admin Auth Token in a shared ConfigMap'
    ],
    optionsEs: [
      'Instance Principal asignado al Worker Node',
      'OKE Workload Identity vinculado al ServiceAccount del Pod de Pagos',
      'Hacer público el bucket con una solicitud preautenticada',
      'Guardar un Auth Token de administrador en un ConfigMap compartido'
    ],
    correctIndex: 1,
    explanationEn:
      'OKE Workload Identity maps OCI IAM policies directly to specific Kubernetes ServiceAccounts/Pods instead of granting broad permissions to the entire Worker Node.',
    explanationEsKid:
      '¡Crack! Workload Identity le da la llave solo al Pod de Pagos, no a todo el autobús (Worker Node).'
  },
  {
    id: 'en-15',
    domain: 'Testing & Securing',
    questionEn:
      'You want to enforce that your OKE cluster only runs container images from OCIR that have been cryptographically signed and not tampered with. What type of key must you create in OCI Vault?',
    questionEs:
      'Quieres garantizar que tu clúster OKE solo ejecute imágenes de contenedores de OCIR firmadas criptográficamente y sin alteraciones. ¿Qué tipo de llave debes crear en OCI Vault?',
    optionsEn: [
      'A symmetric AES key',
      'An asymmetric key (RSA or ECDSA) paired with OKE Image Verification Policy',
      'A Base64 secret in func.yaml',
      'A standard OCI Auth Token'
    ],
    optionsEs: [
      'Una llave simétrica AES',
      'Una llave asimétrica (RSA o ECDSA) junto con Image Verification Policy en OKE',
      'Un secreto Base64 en func.yaml',
      'Un OCI Auth Token estándar'
    ],
    correctIndex: 1,
    explanationEn:
      'OCIR image signing and OKE Image Verification require asymmetric cryptographic keys (RSA or ECDSA) stored in OCI Vault.',
    explanationEsKid:
      '¡Súper! El sello de cera real (Image Signing) siempre usa una llave **asimétrica (RSA o ECDSA)** en OCI Vault.'
  },
  {
    id: 'en-16',
    domain: 'Testing & Securing',
    questionEn:
      'Your team wants to release v2 of a microservice by routing only 5% of live user traffic to v2 first, monitoring error rates, and gradually shifting 100% if healthy. Which deployment strategy is this?',
    questionEs:
      'Tu equipo quiere lanzar la v2 de un microservicio enviando primero solo el 5% del tráfico real a v2, vigilando los errores y pasando gradualmente al 100% si todo va bien. ¿Qué estrategia de despliegue es?',
    optionsEn: [
      'Canary Deployment',
      'Blue/Green Deployment',
      'Recreate Deployment',
      'Big Bang Deployment'
    ],
    optionsEs: [
      'Despliegue Canary',
      'Despliegue Blue/Green',
      'Despliegue Recreate',
      'Despliegue Big Bang'
    ],
    correctIndex: 0,
    explanationEn:
      'Canary deployments expose a small percentage of live users to the new release first to minimize blast radius before full rollout.',
    explanationEsKid:
      '¡Exacto! Probar primero con un 5% de usuarios es el despliegue **Canary** (como darle a probar una galleta nueva a 2 amigos).'
  },
  {
    id: 'en-17',
    domain: 'Monitoring & Troubleshooting',
    questionEn:
      'A client request travels through OCI API Gateway and 5 microservices on OKE, taking 7 seconds to complete. Which OCI service uses OpenTelemetry Traces and Spans to pinpoint the exact slow microservice?',
    questionEs:
      'Una petición viaja por OCI API Gateway y 5 microservicios en OKE, tardando 7 segundos. ¿Qué servicio de OCI usa Traces y Spans de OpenTelemetry para ubicar exactamente qué microservicio es el lento?',
    optionsEn: [
      'OCI Application Performance Monitoring (APM)',
      'OCI Audit Logs',
      'OCI Vault KMS',
      'OCI Container Registry (OCIR)'
    ],
    optionsEs: [
      'OCI Application Performance Monitoring (APM)',
      'OCI Audit Logs',
      'OCI Vault KMS',
      'OCI Container Registry (OCIR)'
    ],
    correctIndex: 0,
    explanationEn:
      'OCI APM provides distributed tracing compatible with OpenTelemetry, showing end-to-end Traces broken down into per-service Spans.',
    explanationEsKid:
      '¡Genial! **OCI APM** es el GPS de la pizza que te muestra en qué paso exacto (Span) se retrasó el viaje (Trace).'
  },
  {
    id: 'en-18',
    domain: 'Monitoring & Troubleshooting',
    questionEn:
      'You need to automatically archive logs from OCI Logging into an OCI Object Storage bucket for long-term compliance without writing custom scripts or running compute instances. Which service should you use?',
    questionEs:
      'Necesitas archivar automáticamente los logs de OCI Logging en un bucket de OCI Object Storage para auditoría a largo plazo sin escribir scripts ni correr servidores Compute. ¿Qué servicio debes usar?',
    optionsEn: [
      'OCI Service Connector Hub',
      'OCI API Gateway',
      'OKE Virtual Nodes',
      'OCI Bastion'
    ],
    optionsEs: [
      'OCI Service Connector Hub',
      'OCI API Gateway',
      'OKE Virtual Nodes',
      'OCI Bastion'
    ],
    correctIndex: 0,
    explanationEn:
      'OCI Service Connector Hub is a managed data-movement service that transfers logs or streams directly to Object Storage, Functions, Monitoring, or Notifications.',
    explanationEsKid:
      '¡Correcto! Service Connector Hub es el tobogán automático que lleva tus cuadernos de logs directo a la bodega barata (Object Storage).'
  },
  {
    id: 'en-19',
    domain: 'Monitoring & Troubleshooting',
    questionEn:
      'An OKE Pod pulls its container image successfully, starts up, and then repeatedly restarts with status `CrashLoopBackOff`. Which command shows the application error logged right before the container crashed?',
    questionEs:
      'Un Pod en OKE descarga su imagen bien, arranca y luego se reinicia repetidamente con estado `CrashLoopBackOff`. ¿Qué comando muestra el error que imprimió la app justo antes de caerse?',
    optionsEn: [
      'kubectl logs <pod-name> --previous',
      'docker login ocir.io',
      'fn list apps',
      'oci iam policy list'
    ],
    optionsEs: [
      'kubectl logs <pod-name> --previous',
      'docker login ocir.io',
      'fn list apps',
      'oci iam policy list'
    ],
    correctIndex: 0,
    explanationEn:
      '`kubectl logs <pod-name> --previous` retrieves stdout/stderr logs from the previously terminated container instance inside the Pod.',
    explanationEsKid:
      '¡Detective 10/10! Con `--previous` ves la última nota que escribió el contenedor justo antes de desmayarse.'
  },
  {
    id: 'en-20',
    domain: 'Containerization & OKE',
    questionEn:
      'You want to run Kubernetes workloads on OKE without managing, patching, or upgrading the operating system of Worker Nodes, paying only for the resources consumed by your Pods. Which OKE option should you choose?',
    questionEs:
      'Quieres correr cargas de Kubernetes en OKE sin administrar, parchear ni actualizar el sistema operativo de los Worker Nodes, pagando solo por los recursos que consumen tus Pods. ¿Qué opción de OKE eliges?',
    optionsEn: [
      'Managed Nodes on Bare Metal shapes',
      'OKE Virtual Nodes (on an Enhanced Cluster)',
      'Self-managed Kubernetes on Compute VMs',
      'OCI Object Storage static hosting'
    ],
    optionsEs: [
      'Managed Nodes en shapes Bare Metal',
      'OKE Virtual Nodes (en un Enhanced Cluster)',
      'Kubernetes administrado manualmente en VMs Compute',
      'Hosting estático en OCI Object Storage'
    ],
    correctIndex: 1,
    explanationEn:
      'OKE Virtual Nodes provide a serverless Kubernetes experience where Oracle manages the underlying node infrastructure and OS patching.',
    explanationEsKid:
      '¡Exacto! Virtual Nodes es el taxi mágico de Kubernetes: Oracle cuida el motor y tú solo pagas por los asientos de tus Pods.'
  }
];

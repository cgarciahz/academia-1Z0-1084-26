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
  },
  {
    id: 'en-21',
    domain: 'Containerization & OKE',
    questionEn:
      'You are deploying a distributed database cluster on OKE where each Pod requires a stable, predictable hostname (`db-0`, `db-1`), ordered startup, and its own dedicated PersistentVolumeClaim. Which Kubernetes workload controller should you use?',
    questionEs:
      'Vas a desplegar un clúster de base de datos distribuida en OKE donde cada Pod necesita un nombre estable y predecible (`db-0`, `db-1`), arranque ordenado y su propio PersistentVolumeClaim dedicado. ¿Qué controlador de Kubernetes debes usar?',
    optionsEn: ['Deployment', 'StatefulSet', 'DaemonSet', 'CronJob'],
    optionsEs: ['Deployment', 'StatefulSet', 'DaemonSet', 'CronJob'],
    correctIndex: 1,
    explanationEn:
      'StatefulSets provide stable network identities, ordered deployment/scaling, and dedicated persistent storage per Pod replica.',
    explanationEsKid:
      '¡Exacto! StatefulSet es como cuartos de hotel numerados (0, 1, 2) donde cada huésped guarda su propia maleta fija.'
  },
  {
    id: 'en-22',
    domain: 'Containerization & OKE',
    questionEn:
      'Your security team requires a log-collection agent Pod to run automatically on every single OKE Managed Worker Node in the cluster, including any new nodes added later. Which Kubernetes object achieves this?',
    questionEs:
      'Tu equipo de seguridad exige que un Pod agente de recolección de logs corra automáticamente en CADA Worker Node gestionado de OKE, incluyendo los nuevos nodos que se agreguen después. ¿Qué objeto de Kubernetes logra esto?',
    optionsEn: ['DaemonSet', 'ReplicaSet', 'ConfigMap', 'Ingress'],
    optionsEs: ['DaemonSet', 'ReplicaSet', 'ConfigMap', 'Ingress'],
    correctIndex: 0,
    explanationEn:
      'A DaemonSet ensures that exactly one copy of a Pod runs on every matching Worker Node in the cluster.',
    explanationEsKid:
      '¡Súper! DaemonSet pone un guardia de seguridad parado obligatoriamente en cada barco (Worker Node).'
  },
  {
    id: 'en-23',
    domain: 'Serverless Technologies',
    questionEn:
      'A CPU-intensive Oracle Function written in Python is running slowly and hitting timeouts, even though it uses very little RAM. How do you allocate more CPU power to the function in OCI Functions?',
    questionEs:
      'Una Oracle Function con mucho cálculo de CPU en Python corre lento y llega al timeout, aunque usa muy poca RAM. ¿Cómo le asignas más potencia de CPU en OCI Functions?',
    optionsEn: [
      'Increase the allocated memory size of the function (e.g., from 256 MB to 1024 MB).',
      'Attach a Bare Metal Compute instance to the function.',
      'Enable CORS on the API Gateway.',
      'Move func.yaml into OCI Streaming.'
    ],
    optionsEs: [
      'Aumentar el tamaño de memoria asignada a la función (ej. de 256 MB a 1024 MB).',
      'Conectar una instancia Bare Metal a la función.',
      'Activar CORS en el API Gateway.',
      'Mover func.yaml hacia OCI Streaming.'
    ],
    correctIndex: 0,
    explanationEn:
      'In OCI Functions, CPU and network throughput scale proportionally with the configured memory size; there is no separate CPU slider.',
    explanationEsKid:
      '¡Truco clave! En OCI Functions, mientras más grande la mochila (RAM), más fuerte es el cerebro (CPU) de tu función automáticamente.'
  },
  {
    id: 'en-24',
    domain: 'Serverless Technologies',
    questionEn:
      'You want to pass a non-sensitive configuration parameter (`LOG_LEVEL=DEBUG`) to all functions inside an OCI Functions application without rebuilding the Docker images. Which Fn CLI command should you run?',
    questionEs:
      'Quieres pasar un parámetro de configuración no sensible (`LOG_LEVEL=DEBUG`) a todas las funciones de una aplicación de OCI Functions sin recompilar las imágenes Docker. ¿Qué comando de Fn CLI ejecutas?',
    optionsEn: [
      'fn config app <app-name> LOG_LEVEL DEBUG',
      'docker push LOG_LEVEL=DEBUG',
      'kubectl expose app LOG_LEVEL',
      'oci vault secret create LOG_LEVEL'
    ],
    optionsEs: [
      'fn config app <app-name> LOG_LEVEL DEBUG',
      'docker push LOG_LEVEL=DEBUG',
      'kubectl expose app LOG_LEVEL',
      'oci vault secret create LOG_LEVEL'
    ],
    correctIndex: 0,
    explanationEn:
      '`fn config app` injects application-wide environment variables into all functions in that application without rebuilding or redeploying images.',
    explanationEsKid:
      '¡Bien! `fn config app` cambia el ajuste para todo el equipo de funciones sin tener que reconstruir el contenedor.'
  },
  {
    id: 'en-25',
    domain: 'Serverless Technologies',
    questionEn:
      'Your public API exposed via OCI API Gateway must offer two subscription tiers: Free clients (100 requests/day) and Gold clients (50,000 requests/day), each identified by an API Key. Which API Gateway feature should you configure?',
    questionEs:
      'Tu API pública en OCI API Gateway debe ofrecer dos planes: clientes Gratis (100 peticiones/día) y clientes Oro (50,000 peticiones/día), identificados por una API Key. ¿Qué funcionalidad de API Gateway configuras?',
    optionsEn: [
      'API Gateway Usage Plans with entitlements and subscribers',
      'Stock Response Backend',
      'OCI Events Rules',
      'Flannel Overlay CNI'
    ],
    optionsEs: [
      'API Gateway Usage Plans con cuotas (entitlements) y suscriptores',
      'Stock Response Backend',
      'Reglas de OCI Events',
      'Flannel Overlay CNI'
    ],
    correctIndex: 0,
    explanationEn:
      'API Gateway Usage Plans let you define tiered rate limits and quotas per subscriber/API key.',
    explanationEsKid:
      '¡Exacto! Usage Plans son las pulseras del parque: pulsera verde (100 juegos) vs. pulsera dorada (50,000 juegos).'
  },
  {
    id: 'en-26',
    domain: 'Serverless Technologies',
    questionEn:
      'Your API Gateway needs to validate a proprietary custom token format (not a standard JWT) before forwarding requests to an OKE backend. What should you configure on the API Gateway deployment?',
    questionEs:
      'Tu API Gateway necesita validar un formato de token propietario personalizado (no es un JWT estándar) antes de reenviar peticiones a OKE. ¿Qué debes configurar en el Deployment de API Gateway?',
    optionsEn: [
      'An OCI Authorizer Function attached to the API Gateway Authentication policy',
      'A CORS wildcard policy',
      'An OCI Block Volume',
      'An OCI Audit Log rule'
    ],
    optionsEs: [
      'Una OCI Authorizer Function conectada a la política de Autenticación del API Gateway',
      'Una política CORS comodín',
      'Un OCI Block Volume',
      'Una regla de OCI Audit Log'
    ],
    correctIndex: 0,
    explanationEn:
      'When standard JWT validation is insufficient, API Gateway delegates custom token verification to an Oracle Function acting as an Authorizer Function.',
    explanationEsKid:
      '¡Crack! Si el pase VIP es inventado por ti y no es JWT estándar, pones a una **Authorizer Function** en la puerta para revisarlo.'
  },
  {
    id: 'en-27',
    domain: 'Serverless Technologies',
    questionEn:
      'During planned backend maintenance, you want an OCI API Gateway route (`/v1/checkout`) to immediately return HTTP 503 with a static JSON message without calling any backend server or function. Which backend type should you select?',
    questionEs:
      'Durante un mantenimiento planificado, quieres que una ruta de OCI API Gateway (`/v1/checkout`) devuelva inmediatamente HTTP 503 con un JSON fijo sin llamar a ningún servidor ni función. ¿Qué tipo de backend eliges?',
    optionsEn: [
      'STOCK_RESPONSE_BACKEND',
      'ORACLE_FUNCTIONS_BACKEND',
      'HTTP_BACKEND',
      'OCI_QUEUE_BACKEND'
    ],
    optionsEs: [
      'STOCK_RESPONSE_BACKEND',
      'ORACLE_FUNCTIONS_BACKEND',
      'HTTP_BACKEND',
      'OCI_QUEUE_BACKEND'
    ],
    correctIndex: 0,
    explanationEn:
      '`STOCK_RESPONSE_BACKEND` returns static HTTP status codes, headers, and bodies directly from API Gateway—ideal for maintenance notices or API mocking.',
    explanationEsKid:
      '¡Súper! Stock Response es colgar un letrero de "Volvemos en 5 minutos" directamente en la puerta sin molestar a nadie adentro.'
  },
  {
    id: 'en-28',
    domain: 'Testing & Securing',
    questionEn:
      'A regulated financial institution requires its OCI Vault Master Encryption Keys to reside inside a physically isolated, single-tenant HSM partition dedicated exclusively to their organization. Which Vault type is required?',
    questionEs: [
      'Una institución financiera regulada exige que sus llaves maestras de OCI Vault vivan dentro de una partición HSM físicamente aislada y dedicada exclusivamente a su organización. ¿Qué tipo de Vault se requiere?'
    ][0],
    optionsEn: [
      'Virtual Private Vault',
      'Default Vault',
      'Software-Protected Vault',
      'OCI Object Storage Bucket'
    ],
    optionsEs: [
      'Virtual Private Vault',
      'Default Vault',
      'Vault protegido por Software',
      'Bucket de OCI Object Storage'
    ],
    correctIndex: 0,
    explanationEn:
      'Virtual Private Vault provides an isolated, single-tenant HSM partition, whereas Default Vault uses a shared multi-tenant HSM partition.',
    explanationEsKid:
      '¡Exacto! Virtual Private Vault es tener tu propio edificio de banco exclusivo solo para ti (partición HSM dedicada).'
  },
  {
    id: 'en-29',
    domain: 'Testing & Securing',
    questionEn:
      'Your microservice fetches a database password from OCI Vault Secrets. How does OCI Vault support zero-downtime password rotation without breaking running applications?',
    questionEs:
      'Tu microservicio lee una contraseña de base de datos desde OCI Vault Secrets. ¿Cómo soporta OCI Vault la rotación de contraseñas sin caída ni romper las apps en ejecución?',
    optionsEn: [
      'By creating new Secret Versions (`CURRENT`, `PENDING`, `DEPRECATED`) so apps can dynamically retrieve the latest version via SDK.',
      'By deleting the Vault and recreating it every month.',
      'By emailing the new password to every Pod.',
      'By storing the password in a public OCIR tag.'
    ],
    optionsEs: [
      'Creando nuevas Secret Versions (`CURRENT`, `PENDING`, `DEPRECATED`) para que las apps recuperen la versión vigente vía SDK.',
      'Borrando el Vault y creándolo de nuevo cada mes.',
      'Enviando la contraseña nueva por correo a cada Pod.',
      'Guardando la contraseña en un tag público de OCIR.'
    ],
    correctIndex: 0,
    explanationEn:
      'OCI Vault Secrets maintain versioned stages (`CURRENT`, `PENDING`, `PREVIOUS`, `DEPRECATED`), allowing smooth credential rotation with zero downtime.',
    explanationEsKid:
      '¡Muy bien! Las versiones de secretos te dejan cambiar la llave de la caja fuerte con suavidad sin apagar tu aplicación.'
  },
  {
    id: 'en-30',
    domain: 'Testing & Securing',
    questionEn:
      'You need automatic mutual TLS (mTLS) encryption, traffic shifting, and service-to-service access policies across 25 microservices running on OKE without modifying any application source code. What should you deploy?',
    questionEs:
      'Necesitas cifrado mutual TLS (mTLS) automático, desvío de tráfico y políticas de acceso entre 25 microservicios en OKE sin modificar el código fuente de las apps. ¿Qué debes desplegar?',
    optionsEn: [
      'A Service Mesh (such as OCI Service Mesh / Istio sidecar proxies)',
      'OCI Queue Dead-Letter Queue',
      'OCI Cloud Shell',
      'OCI File Storage Service'
    ],
    optionsEs: [
      'Un Service Mesh (como OCI Service Mesh / proxies sidecar Istio)',
      'Una Dead-Letter Queue de OCI Queue',
      'OCI Cloud Shell',
      'OCI File Storage Service'
    ],
    correctIndex: 0,
    explanationEn:
      'A Service Mesh injects sidecar proxies alongside Pods to handle mTLS, traffic routing, retries, and observability transparently without code changes.',
    explanationEsKid:
      '¡Genial! El Service Mesh pone un escolta sidecar al lado de cada microservicio que cifra todo con mTLS sin tocar tu código.'
  },
  {
    id: 'en-31',
    domain: 'Cloud Native Fundamentals',
    questionEn:
      'A developer needs to quickly expose tables and stored procedures in an OCI Autonomous Database as secure RESTful JSON APIs with minimal custom backend code. Which Oracle technology is designed for this?',
    questionEs:
      'Un desarrollador necesita exponer rápidamente tablas y procedimientos de una OCI Autonomous Database como APIs REST/JSON seguras con mínimo código backend. ¿Qué tecnología de Oracle está diseñada para esto?',
    optionsEn: [
      'Oracle REST Data Services (ORDS)',
      'Flannel CNI',
      'Kubernetes Cluster Autoscaler',
      'OCI Bastion'
    ],
    optionsEs: [
      'Oracle REST Data Services (ORDS)',
      'Flannel CNI',
      'Kubernetes Cluster Autoscaler',
      'OCI Bastion'
    ],
    correctIndex: 0,
    explanationEn:
      'ORDS is built into Autonomous Database and turns relational tables, views, and PL/SQL into HTTPS REST endpoints automatically.',
    explanationEsKid:
      '¡Exacto! ORDS es la ventanilla exprés pegada a la base de datos que convierte tus tablas en APIs REST en segundos.'
  },
  {
    id: 'en-32',
    domain: 'Cloud Native Fundamentals',
    questionEn:
      'An OKE microservice in a private subnet must upload large backups to OCI Object Storage while keeping all traffic strictly inside the Oracle backbone network (never traversing the public internet). Which gateway is required?',
    questionEs:
      'Un microservicio en OKE dentro de una subnet privada debe subir respaldos grandes a OCI Object Storage manteniendo todo el tráfico estrictamente dentro de la red privada de Oracle (sin salir a internet). ¿Qué gateway se requiere?',
    optionsEn: [
      'Service Gateway',
      'Internet Gateway',
      'NAT Gateway',
      'Public Load Balancer'
    ],
    optionsEs: [
      'Service Gateway',
      'Internet Gateway',
      'NAT Gateway',
      'Load Balancer Público'
    ],
    correctIndex: 0,
    explanationEn:
      'A Service Gateway routes traffic from private subnets directly to OCI services (Object Storage, Vault, OCIR) over the private Oracle network.',
    explanationEsKid:
      '¡Súper! Service Gateway es el túnel secreto directo al almacén de Oracle sin pisar internet.'
  },
  {
    id: 'en-33',
    domain: 'Cloud Native Fundamentals',
    questionEn:
      'In OCI DevOps, your CI/CD Deployment Pipeline must pause before promoting a release to Production OKE so a release manager can review and sign off. Which Deployment Pipeline stage do you add?',
    questionEs:
      'En OCI DevOps, tu Deployment Pipeline debe pausarse antes de publicar en OKE de Producción para que un encargado revise y apruebe el lanzamiento. ¿Qué etapa agregas al pipeline?',
    optionsEn: [
      'Approval Stage',
      'Managed Build Stage',
      'Docker Login Stage',
      'Flannel Stage'
    ],
    optionsEs: [
      'Approval Stage (Etapa de Aprobación)',
      'Managed Build Stage',
      'Docker Login Stage',
      'Flannel Stage'
    ],
    correctIndex: 0,
    explanationEn:
      'OCI DevOps Deployment Pipelines support manual Approval Stages to gate production deployments until authorized reviewers approve.',
    explanationEsKid:
      '¡Bien! La Approval Stage es el botón rojo de "Espera permiso del jefe antes de lanzar el cohete a producción".'
  },
  {
    id: 'en-34',
    domain: 'Containerization & OKE',
    questionEn:
      'You need to run a single containerized batch script that executes for 40 minutes every night without managing servers or setting up a Kubernetes cluster. Which OCI service is the simplest fit?',
    questionEs:
      'Necesitas correr un único script en contenedor que dura 40 minutos cada noche sin administrar servidores ni montar un clúster de Kubernetes. ¿Qué servicio de OCI es la opción más simple?',
    optionsEn: [
      'OCI Container Instances',
      'OCI Functions (max timeout 5 minutes)',
      'Manual Bare Metal server',
      'OCI API Gateway'
    ],
    optionsEs: [
      'OCI Container Instances',
      'OCI Functions (timeout máximo 5 minutos)',
      'Servidor Bare Metal manual',
      'OCI API Gateway'
    ],
    correctIndex: 0,
    explanationEn:
      'OCI Functions has a 300-second (5-minute) max timeout. OCI Container Instances runs serverless containers of any duration without Kubernetes.',
    explanationEsKid:
      '¡Ojo con el límite! Functions solo dura máximo 5 minutos; para un contenedor de 40 minutos sin Kubernetes, usa **OCI Container Instances**.'
  },
  {
    id: 'en-35',
    domain: 'Containerization & OKE',
    questionEn:
      'A Kubernetes Pod on OKE takes 30 seconds to warm up its cache on startup. During those 30 seconds, the Service sends live traffic to it, causing HTTP 500 errors. Which probe fixes this?',
    questionEs:
      'Un Pod en OKE tarda 30 segundos en calentar su caché al arrancar. Durante esos 30 segundos, el Service ya le manda tráfico y da errores HTTP 500. ¿Qué sonda corrige esto?',
    optionsEn: [
      'readinessProbe',
      'livenessProbe only',
      'imagePullSecrets',
      'Cluster Autoscaler'
    ],
    optionsEs: [
      'readinessProbe',
      'Solo livenessProbe',
      'imagePullSecrets',
      'Cluster Autoscaler'
    ],
    correctIndex: 0,
    explanationEn:
      'A `readinessProbe` prevents Kubernetes from routing Service traffic to the Pod until it signals it is ready to serve requests.',
    explanationEsKid:
      '¡Exacto! `readinessProbe` le avisa al mesero cuándo el plato ya está listo para servir sin mandar clientes antes de tiempo.'
  },
  {
    id: 'en-36',
    domain: 'Containerization & OKE',
    questionEn:
      'Which OCI CLI command generates and saves the kubeconfig file needed for `kubectl` to authenticate with an OKE cluster?',
    questionEs:
      '¿Qué comando de OCI CLI genera y guarda el archivo kubeconfig necesario para que `kubectl` se autentique con un clúster OKE?',
    optionsEn: [
      'oci ce cluster create-kubeconfig --cluster-id <OCID> --file $HOME/.kube/config',
      'docker login ocir.io --kubeconfig',
      'fn init --kubeconfig',
      'kubectl create vault-secret'
    ],
    optionsEs: [
      'oci ce cluster create-kubeconfig --cluster-id <OCID> --file $HOME/.kube/config',
      'docker login ocir.io --kubeconfig',
      'fn init --kubeconfig',
      'kubectl create vault-secret'
    ],
    correctIndex: 0,
    explanationEn:
      '`oci ce cluster create-kubeconfig` builds the local kubeconfig file configured with OCI IAM token authentication for `kubectl`.',
    explanationEsKid:
      '¡Acertaste! `oci ce cluster create-kubeconfig` te entrega el mapa oficial para que `kubectl` pueda darle órdenes a tu barco OKE.'
  },
  {
    id: 'en-37',
    domain: 'Containerization & OKE',
    questionEn:
      'You want to minimize the size and security attack surface of your Java/Node.js container image before pushing it to OCIR. Which Dockerfile technique should you use?',
    questionEs:
      'Quieres reducir al mínimo el tamaño y la superficie de ataque de tu imagen Docker antes de subirla a OCIR. ¿Qué técnica de Dockerfile debes usar?',
    optionsEn: [
      'Multi-stage Docker builds copying only the compiled artifact into a minimal runtime base image',
      'Installing all build compilers and debug tools inside the final production image',
      'Running every container as root with `--privileged`',
      'Disabling layer caching permanently'
    ],
    optionsEs: [
      'Multi-stage Docker builds copiando solo el artefacto compilado a una imagen base mínima',
      'Instalar todos los compiladores y herramientas de depuración en la imagen final de producción',
      'Correr cada contenedor como root con `--privileged`',
      'Desactivar la caché de capas permanentemente'
    ],
    correctIndex: 0,
    explanationEn:
      'Multi-stage builds discard build-time dependencies and ship only the lean runtime artifact in a minimal base image (e.g., distroless/alpine).',
    explanationEsKid:
      '¡Muy bien! Multi-stage es cocinar en una cocina grande pero llevar a la fiesta solo la cajita ligera del pastel, sin las ollas sucias.'
  },
  {
    id: 'en-38',
    domain: 'Serverless Technologies',
    questionEn:
      'In OCI Streaming, a new analytics consumer group wants to read all existing messages currently retained in a stream starting from the very oldest available record. Which cursor type should it create?',
    questionEs:
      'En OCI Streaming, un nuevo grupo de consumidores quiere leer TODOS los mensajes retenidos en un stream comenzando desde el registro más antiguo disponible. ¿Qué tipo de cursor debe crear?',
    optionsEn: ['TRIM_HORIZON', 'LATEST', 'DEAD_LETTER', 'STOCK_RESPONSE'],
    optionsEs: ['TRIM_HORIZON', 'LATEST', 'DEAD_LETTER', 'STOCK_RESPONSE'],
    correctIndex: 0,
    explanationEn:
      '`TRIM_HORIZON` positions the cursor at the oldest available message in the partition; `LATEST` reads only new messages arriving after cursor creation.',
    explanationEsKid:
      '¡Súper! `TRIM_HORIZON` empieza desde el principio del río de datos; `LATEST` solo mira lo nuevo que llegue a partir de ahora.'
  },
  {
    id: 'en-39',
    domain: 'Serverless Technologies',
    questionEn:
      'A system must broadcast a single critical alert simultaneously to an ops email list, a Slack channel, PagerDuty, and an HTTPS webhook (fan-out pub/sub). Which OCI service is designed for this?',
    questionEs:
      'Un sistema debe enviar una sola alerta crítica simultáneamente a correos de operaciones, Slack, PagerDuty y un webhook HTTPS (modelo pub/sub fan-out). ¿Qué servicio de OCI está diseñado para esto?',
    optionsEn: [
      'OCI Notifications Service',
      'OCI Queue Service',
      'OCI Block Volume',
      'OCI Registry (OCIR)'
    ],
    optionsEs: [
      'OCI Notifications Service',
      'OCI Queue Service',
      'OCI Block Volume',
      'OCI Registry (OCIR)'
    ],
    correctIndex: 0,
    explanationEn:
      'OCI Notifications implements fan-out pub/sub Topics with subscriptions to Email, Slack, PagerDuty, SMS, HTTPS endpoints, and OCI Functions.',
    explanationEsKid:
      '¡Exacto! El megáfono que avisa a muchos destinos a la vez (email, Slack, webhook) es **OCI Notifications**.'
  },
  {
    id: 'en-40',
    domain: 'Serverless Technologies',
    questionEn:
      'Your API Gateway backend serves product catalog data that rarely changes, and high GET traffic is causing unnecessary Oracle Function invocations. How can you reduce latency and invocations natively in API Gateway?',
    questionEs:
      'Tu backend detrás de API Gateway sirve un catálogo que casi no cambia, y mucho tráfico GET provoca invocaciones innecesarias a Oracle Functions. ¿Cómo reduces latencia e invocaciones nativamente en API Gateway?',
    optionsEn: [
      'Enable Response Caching policy on the API Gateway route.',
      'Increase the Function timeout to 300 seconds.',
      'Switch from HTTPS to HTTP.',
      'Replace API Gateway with OCI Audit Logs.'
    ],
    optionsEs: [
      'Habilitar la política de Response Caching en la ruta del API Gateway.',
      'Aumentar el timeout de la función a 300 segundos.',
      'Cambiar de HTTPS a HTTP.',
      'Reemplazar API Gateway por OCI Audit Logs.'
    ],
    correctIndex: 0,
    explanationEn:
      'API Gateway Response Caching serves repeated GET requests directly from cache, reducing backend load and invocation costs.',
    explanationEsKid:
      '¡Genial! Con Response Caching el portero entrega el folleto repetido de su bolsillo sin despertar a la función cada vez.'
  },
  {
    id: 'en-41',
    domain: 'Serverless Technologies',
    questionEn:
      'When an API Gateway Rate Limiting policy is exceeded by a client, which HTTP status code does OCI API Gateway return?',
    questionEs:
      'Cuando un cliente supera el límite de velocidad (Rate Limiting) configurado en OCI API Gateway, ¿qué código de estado HTTP devuelve?',
    optionsEn: [
      '429 Too Many Requests',
      '200 OK',
      '301 Moved Permanently',
      '404 Not Found'
    ],
    optionsEs: [
      '429 Too Many Requests',
      '200 OK',
      '301 Moved Permanently',
      '404 Not Found'
    ],
    correctIndex: 0,
    explanationEn:
      'API Gateway enforces throttling by returning HTTP `429 Too Many Requests` when a client exceeds the configured request rate.',
    explanationEsKid:
      '¡Exacto! El código `429` es el cartel de "¡Alto, vas demasiado rápido, espera un segundo!".'
  },
  {
    id: 'en-42',
    domain: 'Testing & Securing',
    questionEn:
      'You want to release a new version of an application with zero downtime and instant rollback by maintaining two identical production environments and switching all traffic at once. Which strategy is this?',
    questionEs:
      'Quieres lanzar una nueva versión con cero tiempo de caída y vuelta atrás instantánea manteniendo dos entornos de producción idénticos y cambiando todo el tráfico de golpe. ¿Qué estrategia es?',
    optionsEn: [
      'Blue/Green Deployment',
      'Canary Deployment',
      'Recreate Deployment',
      'Rolling Update'
    ],
    optionsEs: [
      'Despliegue Blue/Green',
      'Despliegue Canary',
      'Despliegue Recreate',
      'Rolling Update'
    ],
    correctIndex: 0,
    explanationEn:
      'Blue/Green maintains two full environments (Blue = current, Green = new) for an instant cutover and instant rollback.',
    explanationEsKid:
      '¡Súper! Dos escenarios listos y cambiar el reflector de golpe con vuelta atrás en 1 segundo = **Blue/Green**.'
  },
  {
    id: 'en-43',
    domain: 'Testing & Securing',
    questionEn:
      'Which testing practice intentionally injects controlled failures—such as killing Pods or adding network latency—to verify that a cloud-native system recovers gracefully?',
    questionEs:
      '¿Qué práctica de pruebas inyecta fallos controlados a propósito —como matar Pods o agregar latencia de red— para comprobar que un sistema cloud-native se recupera bien?',
    optionsEn: [
      'Chaos Engineering / Chaos Testing',
      'Unit Testing',
      'Static Code Analysis (SAST)',
      'Spell Checking'
    ],
    optionsEs: [
      'Chaos Engineering / Chaos Testing',
      'Pruebas Unitarias',
      'Análisis Estático (SAST)',
      'Revisión Ortográfica'
    ],
    correctIndex: 0,
    explanationEn:
      'Chaos Engineering validates system resilience, self-healing, and circuit breakers by injecting real-world faults in a controlled manner.',
    explanationEsKid:
      '¡Exacto! Probar si tu cohete de papel resiste un ventilador encendido a propósito es **Chaos Testing**.'
  },
  {
    id: 'en-44',
    domain: 'Testing & Securing',
    questionEn:
      'A Compute VM running a Spring Boot app needs to read files from OCI Object Storage without storing API signing keys on disk. Which IAM authentication mechanism should be used?',
    questionEs:
      'Una VM Compute corriendo una app Spring Boot necesita leer archivos de OCI Object Storage sin guardar llaves API en disco. ¿Qué mecanismo de autenticación IAM debe usarse?',
    optionsEn: [
      'Instance Principal + Dynamic Group + IAM Policy',
      'Hardcoded user password in application.properties',
      'Public pre-authenticated URL for the entire tenancy',
      'Auth Token in a Git commit'
    ],
    optionsEs: [
      'Instance Principal + Dynamic Group + IAM Policy',
      'Contraseña escrita en application.properties',
      'URL pública para todo el tenancy',
      'Auth Token dentro de un commit en Git'
    ],
    correctIndex: 0,
    explanationEn:
      'Compute instances authenticate to OCI APIs without static keys using Instance Principals paired with a Dynamic Group and IAM Policy.',
    explanationEsKid:
      '¡Perfecto! Recuerda la regla: VM = **Instance Principal**, OCI Function = **Resource Principal**, Pod en OKE = **Workload Identity**.'
  },
  {
    id: 'en-45',
    domain: 'Testing & Securing',
    questionEn:
      'How does OCI Vault Envelope Encryption protect large application datasets efficiently?',
    questionEs:
      '¿Cómo protege eficientemente el cifrado por sobre (Envelope Encryption) de OCI Vault grandes volúmenes de datos?',
    optionsEn: [
      'A Master Encryption Key (MEK) encrypts a Data Encryption Key (DEK), and the DEK encrypts the actual data.',
      'It encodes all files in Base64 without any key.',
      'It sends the entire database over HTTP to the HSM for every single row.',
      'It disables TLS to save CPU.'
    ],
    optionsEs: [
      'Una Master Encryption Key (MEK) cifra una Data Encryption Key (DEK), y la DEK cifra los datos reales.',
      'Codifica todos los archivos en Base64 sin ninguna llave.',
      'Envía toda la base de datos por HTTP al HSM por cada fila.',
      'Desactiva TLS para ahorrar CPU.'
    ],
    correctIndex: 0,
    explanationEn:
      'In Envelope Encryption, the MEK stays safely inside OCI Vault KMS and encrypts the DEK, while the DEK performs fast local data encryption.',
    explanationEsKid:
      '¡Brillante! La llave maestra (MEK) nunca sale de la bóveda; solo cierra el sobre donde viaja la llave de trabajo (DEK).'
  },
  {
    id: 'en-46',
    domain: 'Monitoring & Troubleshooting',
    questionEn:
      'You added `console.log()` statements inside your OCI Function, invoked it successfully, but no logs appear in OCI Logging. What must you enable?',
    questionEs:
      'Agregaste `console.log()` dentro de tu OCI Function, la invocaste con éxito, pero no aparece ningún log en OCI Logging. ¿Qué debes habilitar?',
    optionsEn: [
      'Enable Invocation Logs (Service Logs) on the OCI Functions Application.',
      'Enable Provisioned Concurrency.',
      'Create an OCI Queue.',
      'Attach an Internet Gateway to the subnet.'
    ],
    optionsEs: [
      'Habilitar los Invocation Logs (Service Logs) en la Application de OCI Functions.',
      'Habilitar Provisioned Concurrency.',
      'Crear una OCI Queue.',
      'Conectar un Internet Gateway a la subnet.'
    ],
    correctIndex: 0,
    explanationEn:
      'Function stdout/stderr output is captured in OCI Logging only after enabling the Function Invocation Service Log on its Application.',
    explanationEsKid:
      '¡Bien! Si no enciendes los **Invocation Logs** en tu Application de Functions, tus `console.log()` no se guardan en el diario.'
  },
  {
    id: 'en-47',
    domain: 'Monitoring & Troubleshooting',
    questionEn:
      'You want to trigger an automated Slack alert whenever your API Gateway `5xx` error count exceeds 5 errors in a 1-minute window. Which two OCI services do you combine?',
    questionEs:
      'Quieres disparar una alerta automática en Slack cada vez que los errores `5xx` de tu API Gateway superen 5 en 1 minuto. ¿Qué dos servicios de OCI combinas?',
    optionsEn: [
      'OCI Monitoring (Alarm with MQL query) + OCI Notifications (Topic with Slack subscription)',
      'OCI Vault + OCIR',
      'OCI DevOps + OCI File Storage',
      'OCI Bastion + OCI Queue'
    ],
    optionsEs: [
      'OCI Monitoring (Alarma con consulta MQL) + OCI Notifications (Topic suscrito a Slack)',
      'OCI Vault + OCIR',
      'OCI DevOps + OCI File Storage',
      'OCI Bastion + OCI Queue'
    ],
    correctIndex: 0,
    explanationEn:
      'OCI Monitoring evaluates MQL queries and fires Alarms to an OCI Notifications Topic, which delivers the alert to Slack, Email, or PagerDuty.',
    explanationEsKid:
      '¡Exacto! Monitoring mira el tablero con MQL y toca la sirena de **OCI Notifications** hacia Slack.'
  },
  {
    id: 'en-48',
    domain: 'Monitoring & Troubleshooting',
    questionEn:
      'An auditor asks who deleted an OKE cluster yesterday at 14:00 UTC. Which OCI Logging category automatically records every control-plane API call made in your tenancy?',
    questionEs:
      'Un auditor pregunta quién eliminó un clúster OKE ayer a las 14:00 UTC. ¿Qué categoría de OCI Logging registra automáticamente cada llamada a las APIs de control en tu tenancy?',
    optionsEn: ['Audit Logs', 'Custom Logs', 'APM Spans', 'Container stdout'],
    optionsEs: ['Audit Logs', 'Custom Logs', 'APM Spans', 'Container stdout'],
    correctIndex: 0,
    explanationEn:
      'OCI Audit Logs are enabled automatically and cannot be disabled; they capture all control-plane API operations (who did what and when).',
    explanationEsKid:
      '¡Perfecto! Las cámaras de seguridad automáticas que graban quién tocó o borró algo en OCI son los **Audit Logs**.'
  },
  {
    id: 'en-49',
    domain: 'Containerization & OKE',
    questionEn:
      'An OKE consumer microservice processes messages from OCI Streaming and needs to scale Pods dynamically based on stream lag—and scale down to 0 Pods when idle. Which open-source Kubernetes tool integrates with OCI Monitoring metrics for this?',
    questionEs:
      'Un microservicio consumidor en OKE procesa mensajes de OCI Streaming y debe escalar Pods dinámicamente según el retraso del stream (y bajar a 0 Pods cuando esté inactivo). ¿Qué herramienta Kubernetes se integra con métricas de OCI Monitoring para esto?',
    optionsEn: [
      'KEDA (Kubernetes Event-driven Autoscaling)',
      'Docker Compose',
      'OCI Cloud Shell',
      'Flannel CNI'
    ],
    optionsEs: [
      'KEDA (Kubernetes Event-driven Autoscaling)',
      'Docker Compose',
      'OCI Cloud Shell',
      'Flannel CNI'
    ],
    correctIndex: 0,
    explanationEn:
      'KEDA enables event-driven Pod autoscaling (including scale-to-zero) based on queue depth or stream lag metrics.',
    explanationEsKid:
      '¡Genial! **KEDA** mira la fila de mensajes y sube o baja tus Pods hasta 0 cuando no hay trabajo.'
  },
  {
    id: 'en-50',
    domain: 'Testing & Securing',
    questionEn:
      'You need to apply firewall ingress rules ONLY to a specific group of backend Compute/OKE resources without affecting other unrelated resources sharing the same VCN subnet. What should you use?',
    questionEs:
      'Necesitas aplicar reglas de firewall de entrada SOLO a un grupo específico de recursos backend sin afectar otros recursos que comparten la misma subnet de VCN. ¿Qué debes usar?',
    optionsEn: [
      'Network Security Groups (NSGs)',
      'Subnet-wide Security Lists only',
      'Internet Gateway',
      'OCI Notifications'
    ],
    optionsEs: [
      'Network Security Groups (NSGs)',
      'Solo Security Lists de toda la subnet',
      'Internet Gateway',
      'OCI Notifications'
    ],
    correctIndex: 0,
    explanationEn:
      'NSGs attach directly to specific VNICs/resources (or Pods in VCN-Native OKE), whereas Security Lists apply broadly to every resource in a subnet.',
    explanationEsKid:
      '¡10/10! Un **NSG** es un guardaespaldas personal solo para los recursos elegidos, no una reja para toda la cuadra.'
  }
];


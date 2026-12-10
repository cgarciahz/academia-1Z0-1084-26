# ☁️ OCI Cloud Quest 2026 — Academia Interactiva `1Z0-1084-26`

Aplicación web interactiva, colorida y gamificada para aprender, memorizar y aprobar la certificación oficial **Oracle Cloud Infrastructure 2026 Developer Professional (`1Z0-1084-26`)**, combinando explicaciones sencillas (nivel niño de 8 años + analogías cotidianas) con detalles técnicos profundos, comandos reales y trampas típicas del examen.

## 🌐 Demo en Vivo (Railway)
- **URL de despliegue:** https://oci-cloud-quest-2026-production.up.railway.app
- **Healthcheck:** https://oci-cloud-quest-2026-production.up.railway.app/health

---

## 🎯 Dominios Oficiales Cubiertos (`1Z0-1084-26`)
| Mundo | Dominio Oficial del Examen | Peso | Temas Clave |
| :--- | :--- | :---: | :--- |
| ☁️ **Mundo 1** | Cloud Native Fundamentals | **11%** | 12-Factor App, Microservicios vs. Monolito, OCI DevOps (`build_spec.yaml`), Compartments, VCN, NAT & Service Gateway |
| 🐳 **Mundo 2** | Cloud Native Applications & Containerization | **33%** | Docker & Multi-Stage Builds, OCIR (`Auth Token` + `imagePullSecrets`), OKE Control Plane/Nodes, VCN-Native vs. Flannel, Managed vs. Virtual Nodes, Block Volume (RWO) vs. File Storage (RWX), HPA/VPA/KEDA/Cluster Autoscaler, Container Instances |
| ⚡ **Mundo 3** | Leveraging Serverless Technologies | **33%** | OCI Functions (`fn deploy`, `func.yaml`), Cold Starts & Provisioned Concurrency, API Gateway (`HTTP_BACKEND`, `ORACLE_FUNCTIONS_BACKEND`, `STOCK_RESPONSE_BACKEND`, JWT, Authorizer Functions, Rate Limiting), OCI Events (CloudEvents), OCI Streaming (Kafka), OCI Queue (Visibility Timeout, DLQ), OCI Notifications |
| 🛡️ **Mundo 4** | Testing & Securing Cloud Native Applications | **13%** | Unit/Integration/Contract/Chaos Testing, Rolling/Blue-Green/Canary, IAM Policies & Dynamic Groups (`read secret-bundles`), Instance Principals, Resource Principals, OKE Workload Identity, OCI Vault (KMS/HSM/Secrets), Image Signing & NSGs |
| 🔭 **Mundo 5** | Monitoring & Troubleshooting Cloud Native Apps | **10%** | OCI Logging (Service/Custom/Audit Logs), OCI Monitoring (MQL & Alarms), OCI APM (OpenTelemetry Traces/Spans), Service Connector Hub, Troubleshooting (`ImagePullBackOff`, `CrashLoopBackOff`, `Exec format error`) |

---

## ✨ Funcionalidades Principales
- **📚 Fichas Duales (Modo Niño + Modo Pro):** Cada concepto incluye su nombre oficial en OCI, explicación sencilla, analogía del mundo real, truco secreto de memoria, detalle técnico profundo y **⚠️ trampa típica del examen**.
- **📖 Diccionario Mágico de Siglas (37 términos) + Palabras Clicables:** Haz clic en cualquier sigla subrayada (`OCI`, `OKE`, `OCIR`, `VCN`, `IAM`, `DLQ`, `KMS`, `APM`, `RWO`, `RWX`, etc.) dentro de las fichas para ver su significado al instante sin salir de la app.
- **📝 Simulador de Examen Real en Inglés (con Traducción Oculta):** 20 escenarios realistas tipo examen en inglés (modo práctica y cronometrado de 35 min evaluado contra el 68% oficial), con botón **👁️ Ver traducción al español** oculto por defecto y explicación fácil al responder.
- **🎮 Arcade Infantil + Juegos del Diccionario OCI:** Tres minijuegos interactivos (*🎈 Explota el Globo Correcto*, *🚀 Arma la Sigla del Cohete* y *⚡ Superhéroe al Rescate*) integrados también en el Diccionario de Siglas para digerir cada concepto jugando.
- **👤 Gestión de Usuarios y Tabla de Progreso (Máx. 10):** Acceso obligatorio por nombre de usuario único (sin contraseñas) respaldado por Express API (`/api/users`). Si ingresa un usuario #11, el sistema elimina automáticamente al usuario con menor progreso.
- **📊 Gamificación:** Barra de progreso global fija (0%–100%), rangos (*Explorador de Nubes* → *Maestro OCI 2026*), medallas por mundo y confeti al completar metas.

---

## 🛠️ Stack Tecnológico
- **Frontend:** React 19 + Vite 6 + Lucide Icons + `canvas-confetti`
- **Backend:** Node.js + Express 5 (sirviendo `dist/` estático + API REST de usuarios/progreso)
- **Despliegue:** Railway (`process.env.PORT || 3000`, `0.0.0.0`, healthcheck `/health`)

---

## 🚀 Ejecución Local

```bash
# 1. Instalar dependencias
npm install

# 2. Compilar frontend y arrancar servidor (modo producción)
npm run build
npm start
```

Abre `http://localhost:3000` en tu navegador.

> **Nota de persistencia en Railway:** Los usuarios se guardan en `data/users.json`. Para conservarlos incluso entre redespliegues de código en Railway, monta un **Volume** en `/app/data`.

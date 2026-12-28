# RateYourProject

Plataforma de análisis de proyectos técnicos mediante inteligencia artificial. Los usuarios pueden subir sus archivos Markdown para obtener una evaluación hexagonal de hireabilidad basada en seniority y rol (Frontend, Backend, DevOps).

## Funcionalidades

- **Dashboard de carrera**: Readiness score, scores por track, próxima acción recomendada y actividad reciente con animaciones naturales
- **Análisis de Proyectos**: Sube carpetas `.zip` o un link público de GitHub y recibe un análisis completo
- **Gráfico Hexagonal**: Visualización de hireabilidad en 6 dimensiones clave
- **Take-homes**: Subí la consigna en `.md` o `.txt` y tu solución en `.md`, `.txt`, `.zip` o GitHub; recebí feedback estructurado como si te evaluara un tech lead
- **System Design**: Practicá con un canvas Excalidraw integrado, prompts de system design y feedback de entrevistador
- **Múltiples Roles**: Evaluación personalizada para Frontend, Backend y DevOps
- **Niveles de Seniority**: Análisis adaptado a Junior, Mid-Level, Senior y Lead
- **Límites por track**: Hasta 2 reviews de proyectos, 2 take-homes y 2 system designs por cuenta
- **Versión Premium**: Recomendaciones avanzadas, o pivote de ideas dependiendo del producto

## Tech Stack

### Frontend
- **Framework**: Next.js 14+ (App Router)
- **Styling**: TailwindCSS
- **Testing**: Vitest
- **Language**: TypeScript

### Backend 
- **Language**: Go
- **API**: REST
- **Database**: PostgreSQL (Supabase)



## Requisitos Previos

- Node.js 18+
- Go 1.21+
- PostgreSQL (Supabase)
  

## Instalación

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
go mod download
go run cmd/server/main.go
```

### Variables de Entorno

#### Frontend (.env.local)
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_API_URL=http://localhost:8080
```

#### Backend (.env)
```
PORT=8080
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
DATABASE_URL=postgresql://postgres:password@db.your-project.supabase.co:5432/postgres
OPEN_AI_API_KEY=your_openai_api_key
JWT_SECRET=your_jwt_secret
```

## Estructura del Proyecto

```
/
├── frontend/          # Next.js application
│   ├── src/
│   │   ├── app/      # App Router pages
│   │   ├── components/ # UI components
│   │   ├── lib/      # Utilities
│   │   └── services/ # API clients
│   └── tests/        # Vitest tests
├── backend/          # Go application
│   ├── cmd/         # Entry points
│   ├── internal/    # Private packages
│   │   ├── handlers/ # HTTP handlers
│   │   ├── services/ # Business logic
│   │   ├── models/   # Data models
│   │   └── repository/ # Database access
│   └── tests/       # Go tests
└── skills/          # Agent rules
```


## Testing

### Frontend
```bash
cd frontend
npm run test
npm run test:coverage
```

### Backend
```bash
cd backend
go test ./...
go test -cover ./...
```


### GitHub repositories and shareable scorecards

Apply [the analysis project-name migration](backend/migrations/20261227_analysis_project_name.sql) in Supabase before deploying the updated backend. Existing evaluations use their evaluation title when the original project name is unavailable.

A public GitHub repository URL evaluates the default branch with the same workflow as ZIP uploads. The result screen can download a scorecard as a PNG and share it through the device share menu when file sharing is supported.

### Take-homes and system design

Apply [the take-homes and system-design migration](backend/migrations/20261228_take_homes_and_system_designs.sql) in Supabase before deploying the updated backend. It creates `take_homes` and `system_designs`, both indexed by `(user_id, created_at DESC)`.

New endpoints:

- `GET /api/analysis` lists the user's project evaluations.
- `POST /api/take-homes/upload` (SSE) evaluates an assignment `.md`/`.txt` plus a solution `.md`/`.txt`, `.zip`, or public GitHub URL.
- `GET /api/take-homes` and `GET /api/take-homes/:id` return saved feedback.
- `POST /api/system-design/evaluate` (SSE) evaluates an Excalidraw scene plus a design brief.
- `GET /api/system-design` and `GET /api/system-design/:id` return saved designs and feedback.

Each track allows up to 2 evaluations per user and enforces the limit on the backend. System design practice uses `@excalidraw/excalidraw` loaded client-side in the dashboard.

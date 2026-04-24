## 1. Architecture Design
```mermaid
flowchart TD
    Frontend[React Frontend] --> API[API Layer]
    API --> Backend[Backend Services]
    Backend --> Database[Supabase Database]
    Backend --> External[External Services]
    External --> LLM[LLM API]
```

## 2. Technology Description
- Frontend: React@18 + Tailwind CSS@3 + Vite
- Initialization Tool: vite-init
- Backend: Supabase (Authentication, Database, Storage)
- Database: Supabase (PostgreSQL)
- External Services: LLM API for AI functionalities

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Grade selection page |
| /home | Personalized dashboard based on academic year |
| /home/sophomore | Sophomore (exploration phase) dashboard |
| /home/junior | Junior (building phase) dashboard |
| /home/senior | Senior (sprint phase) dashboard |
| /assessment | Career assessment and job matching |
| /project-teaching | Project guidance and learning resources |
| /resume-optimization | Resume optimization and information aggregation |
| /micro-start | Short-term practice projects |
| /jd-translator | JD analysis tool |
| /skill-tree | Skill visualization and progress tracking |
| /mock-interview | AI mock interview practice |
| /profile | User profile and settings |

## 4. API Definitions
### 4.1 Frontend API Calls
| Endpoint | Method | Purpose |
|----------|--------|---------|
| /api/assessment | POST | Career assessment and job matching |
| /api/project-teaching | GET | Get project guidance and learning resources |
| /api/resume-optimization | POST | Resume analysis and optimization |
| /api/micro-start | GET | Get short-term practice projects |
| /api/jd-analyze | POST | Analyze job description and return insights |
| /api/skill-tree | GET | Get skill tree for target position |
| /api/mock-interview | POST | Start mock interview session |
| /api/mock-interview/feedback | POST | Get feedback on interview response |
| /api/user-progress | GET | Get user's progress data |
| /api/user-progress | PUT | Update user's progress data |

## 5. Server Architecture Diagram
```mermaid
flowchart TD
    Client[Frontend] --> Controller[API Controller]
    Controller --> Service[Business Logic Service]
    Service --> Repository[Data Repository]
    Repository --> Database[Supabase Database]
    Service --> LLMService[LLM Integration Service]
    LLMService --> LLMAPI[LLM API]
```

## 6. Data Model
### 6.1 Data Model Definition
```mermaid
erDiagram
    USER ||--o{ ASSESSMENT_RESULT : has
    USER ||--o{ PROJECT : has
    USER ||--o{ RESUME : has
    USER ||--o{ SKILL_PROGRESS : tracks
    USER ||--o{ INTERVIEW_RECORD : has
    USER ||--o{ ROADMAP : follows
    ROADMAP ||--o{ TASK : contains
    ASSESSMENT_RESULT ||--o{ SKILL_GAP : identifies
    PROJECT ||--o{ SKILL : requires
    RESUME ||--o{ EXPERIENCE : includes
```

### 6.2 Data Definition Language
```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  academic_year TEXT,
  target_position TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Assessment Result table
CREATE TABLE assessment_result (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  assessment_type TEXT,
  results JSONB,
  matching_jobs JSONB,
  gap_analysis JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Project table
CREATE TABLE project (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  title TEXT NOT NULL,
  description TEXT,
  skills JSONB,
  status TEXT DEFAULT 'in_progress',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Resume table
CREATE TABLE resume (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  content JSONB,
  diagnosis_score INTEGER,
  optimization_suggestions JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Skill Progress table
CREATE TABLE skill_progress (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  skill_name TEXT NOT NULL,
  proficiency INTEGER DEFAULT 0,
  last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Interview Record table
CREATE TABLE interview_record (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  interview_type TEXT,
  target_job TEXT,
  conversation JSONB,
  total_score INTEGER,
  feedback TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Roadmap table
CREATE TABLE roadmap (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  target_job TEXT,
  stages JSONB,
  progress INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Task table
CREATE TABLE task (
  id UUID PRIMARY KEY,
  roadmap_id UUID REFERENCES roadmap(id),
  title TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'pending',
  deadline DATE,
  order_num INTEGER
);

-- Micro Start Project table
CREATE TABLE micro_start_project (
  id UUID PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  estimated_time TEXT,
  difficulty TEXT,
  skills JSONB,
  resources JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Grants
GRANT SELECT ON users, assessment_result, project, resume, skill_progress, interview_record, roadmap, task, micro_start_project TO anon;
GRANT ALL PRIVILEGES ON users, assessment_result, project, resume, skill_progress, interview_record, roadmap, task, micro_start_project TO authenticated;
```